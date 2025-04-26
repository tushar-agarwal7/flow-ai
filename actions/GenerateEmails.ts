"use server";

// import { GoogleGenerativeAI } from "@google/generative-ai";
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { HumanMessage, SystemMessage } from '@langchain/core/messages';
import { Resend } from "resend";
import { prisma } from "@/lib/prisma";
// import { auth } from "@clerk/nextjs";
import { getSessionUser } from "@/lib/auth/auth";
import type { Campaign, Lead } from "@/lib/generated/prisma";

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const google = new ChatGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_API_KEY,
    model: 'gemini-1.5-pro',
    temperature: 1,
    maxRetries : 2,
  });
const resend = new Resend(process.env.RESEND_API_KEY!);

interface GenerateEmailsParams {
  csvData: {
    headers: string[];
    data: Record<string, string>[];
    totalRows: number;
  };
  tone: string;
  emailType: string;
  context: string;
}

interface CampaignWithLeads extends Campaign {
  leads: Lead[];
}

export async function generateAndSendEmails({
  csvData,
  tone,
  emailType,
  context
}: GenerateEmailsParams) {
  const session = await getSessionUser();
  if (!session) {
    throw new Error("Unauthorized");
  }

  // Create campaign in database
  const campaign = await prisma.campaign.create({
    data: {
      name: `Campaign ${new Date().toISOString()}`,
      tone,
      emailType,
      context,
      status: "sending",
      userId: session.id,
      leads: {
        create: csvData.data.map(row => ({
          email: row.email,
          name: row.name,
          data: row, // Store all CSV data as JSON
          status: "pending"
        }))
      }
    },
    include: {
      leads: true
    }
  });

  try {
    if (emailType === "generic") {
       GenericMail(context, tone, campaign);
    } else {
       CustomMail(context, tone, campaign);
    }

    // Update campaign status to completed

  } catch (error) {
    // Update campaign status to failed

  }
}

const CustomMail = async (
  context: string,
  tone: string,
  campaign: CampaignWithLeads
) => {
  const emailPromises = campaign.leads.map(async (lead) => {
    try {
      const systemMessage = new SystemMessage(
        `You are an expert email copywriter.
Based on the following context, write a professional, personalized email that is ready to send.
Do not leave any placeholders like [name] or [company].
Strictly use only the information given in the context — do not assume or invent any new details.
The email tone should match the one described in the context.

The goal of the email is to be engaging, personalized, and focused on building a business relationship.

Here is the context:

${context}

Important Rules:

Generate a final, complete email.

Do not add any extra information not provided.

Match the tone exactly.

Personalize it properly based on the recipient's details: ${JSON.stringify(lead.data)}.

Make it ${tone} tone.`
      );

      const humanMessage = new HumanMessage(context);
      const result = await google.invoke([systemMessage, humanMessage]);
      const personalizedContent = result.content.toString();

      // Send email
      await resend.emails.send({
        from: "your-verified-domain@resend.dev",
        to: lead.email,
        subject: "Your Email Subject",
        html: personalizedContent,
      });

      await prisma.campaign.update({
        where: { id: campaign.id },
        data: { status: "completed" }
      });
      // Update lead status
      await prisma.lead.update({
        where: { id: lead.id },
        data: {
          status: "sent",
          sentAt: new Date()
        }
      });
    } catch (error) {
      // Update lead status to failed
      await prisma.lead.update({
        where: { id: lead.id },
        data: { status: "failed" }
      });
      await prisma.campaign.update({
        where: { id: campaign.id },
        data: { status: "failed" }
      });
      throw error;
    }
  });

  await Promise.all(emailPromises);
};

const GenericMail = async (
  context: string,
  tone: string,
  campaign: CampaignWithLeads
) => {
  const systemMessage = new SystemMessage(
    `You are an expert email copywriter. Generate a professional email in a ${tone} tone.
    The email should be engaging, personalized, and focused on building a business relationship.
    This mail will be sent to multiple people from the list, so make it gender-neutral and don't target specific individuals.
    This mail will be directly sent to customers, so don't add variables for recipient names or companies.
    Just make the end of the mail as a signature.`
  );

  const humanMessage = new HumanMessage(context);
  const result = await google.invoke([systemMessage, humanMessage]);
  const emailContent = result.content.toString();

  const emailPromises = campaign.leads.map(async (lead) => {
    try {
      // Send email
      await resend.emails.send({
        from: "sudhanshusaudiayal15@gmail.com ",
        to: "sudhanshusaudiayal15@gmail.com ",
        subject: "Your Email Subject",
        html: emailContent,
      });

      await prisma.campaign.update({
        where: { id: campaign.id },
        data: { status: "completed" }
      });
      // Update lead status
      await prisma.lead.update({
        where: { id: lead.id },
        data: {
          status: "sent",
          sentAt: new Date()
        }
      });
    } catch (error) {
      // Update lead status to failed
      await prisma.lead.update({
        where: { id: lead.id },
        data: { status: "failed" }
      });
      await prisma.campaign.update({
        where: { id: campaign.id },
        data: { status: "failed" }
      });
      throw error;
    }
  });

  await Promise.all(emailPromises);
};
