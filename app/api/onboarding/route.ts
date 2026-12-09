// app/api/onboarding/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser, setSessionCookie } from "@/lib/auth/auth";
import { v2 as cloudinary } from 'cloudinary';

// Configure Cloudinary (you might already have this in a separate config file)
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(request: Request) {
  try {
    const sessionUser = await getSessionUser();
    
    if (!sessionUser) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }
    
    // Process form data
    const formData = await request.formData();
    
    // Parse JSON data
    const companyBasics = JSON.parse(formData.get('companyBasics') as string);
    const brandProfile = JSON.parse(formData.get('brandProfile') as string);
    const contextCollection = JSON.parse(formData.get('contextCollection') as string);
    
    // Handle logo file upload to Cloudinary
    let logoUrl: string | null = null;
    const logoFile = formData.get('logo') as File;
    
    if (logoFile && logoFile.size > 0) {
      try {
        // Convert file to base64 for Cloudinary upload
        const arrayBuffer = await logoFile.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const base64String = `data:${logoFile.type};base64,${buffer.toString('base64')}`;
        
        // Upload to Cloudinary
        const logoUpload = await cloudinary.uploader.upload(base64String, {
          folder: `onboarding/logos/${sessionUser.id}`,
          resource_type: 'image',
          transformation: [
            { width: 500, height: 500, crop: 'limit' }, // Optimize logo size
            { quality: 'auto' }
          ]
        });
        
        logoUrl = logoUpload.secure_url;
      } catch (logoError) {
        console.error("Error uploading logo:", logoError);
        // Continue without logo rather than failing entire onboarding
      }
    }
    
    // Create company first
    const company = await prisma.company.create({
      data: {
        name: companyBasics.name,
        website: companyBasics.website,
        industry: companyBasics.industry,
        size: companyBasics.size,
        fundingStage: companyBasics.fundingStage,
        logo: logoUrl,
        primaryColor: brandProfile.primaryColor,
        missionStatement: brandProfile.missionStatement,
        targetAudience: brandProfile.targetAudience,
        description: `${brandProfile.missionStatement} ${contextCollection.productDescriptions}`.trim(),
        onboardingCompleted: true,
      },
    });
    
    // Link user to company
    const updatedUser = await prisma.user.update({
      where: {
        id: sessionUser.id,
      },
      data: {
        companyId: company.id,
      },
    });
    
    // Refresh session cookie with updated companyId so dashboard APIs work immediately
    await setSessionCookie({
      id: updatedUser.id,
      email: updatedUser.email,
      name: updatedUser.name,
      role: updatedUser.role,
      companyId: company.id,
    });
    
    // Process and upload documents to Cloudinary
    const documentPromises = [];
    
    for (const [key, value] of formData.entries()) {
      if (key.startsWith('document-') && value instanceof File) {
        const documentFile = value as File;
        
        if (documentFile.size > 0) {
          const documentPromise = (async () => {
            try {
              // Convert file to base64 for Cloudinary upload
              const arrayBuffer = await documentFile.arrayBuffer();
              const buffer = Buffer.from(arrayBuffer);
              const base64String = `data:${documentFile.type};base64,${buffer.toString('base64')}`;
              
              // Upload to Cloudinary (supports PDFs, DOCX, etc.)
              const documentUpload = await cloudinary.uploader.upload(base64String, {
                folder: `onboarding/documents/${company.id}`,
                resource_type: 'auto', // Automatically detect file type
                use_filename: true,
                unique_filename: true
              });
              
              // Determine file type from original filename
              const fileType = documentFile.name.split('.').pop()?.toLowerCase() || 'unknown';
              
              // Create document record with Cloudinary URL
              return await prisma.document.create({
                data: {
                  companyId: company.id,
                  name: documentFile.name,
                  fileUrl: documentUpload.secure_url,
                  fileType: fileType,
                  status: "uploaded",
                },
              });
            } catch (docError) {
              console.error(`Error uploading document ${documentFile.name}:`, docError);
              // Return null for failed uploads, but don't fail entire process
              return null;
            }
          })();
          
          documentPromises.push(documentPromise);
        }
      }
    }
    
    // Wait for all document uploads to complete
    if (documentPromises.length > 0) {
      const documentResults = await Promise.all(documentPromises);
      const successfulUploads = documentResults.filter(result => result !== null);
      console.log(`Successfully uploaded ${successfulUploads.length} out of ${documentPromises.length} documents`);
    }
    
    return NextResponse.json({
      message: "Onboarding completed successfully",
      companyId: company.id,
    });
    
  } catch (error) {
    console.error("Error in onboarding:", error);
    
    // More detailed error logging for debugging
    if (error instanceof Error) {
      console.error("Error details:", {
        message: error.message,
        stack: error.stack,
        name: error.name
      });
    }
    
    return NextResponse.json(
      { 
        message: "An error occurred during onboarding",
        // Only include error details in development
        ...(process.env.NODE_ENV === 'development' && { 
          error: error instanceof Error ? error.message : String(error) 
        })
      },
      { status: 500 }
    );
  }
}