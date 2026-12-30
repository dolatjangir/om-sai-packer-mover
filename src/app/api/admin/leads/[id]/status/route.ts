
import { NextResponse } from "next/server";
import { auth } from "@/auth";

import { LeadStatus } from "@prisma/client";
import { prisma } from "../../../../../../../lib/prisma";

const VALID_STATUSES = Object.values(LeadStatus);

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // 1. Verify admin authentication
    const session = await auth();

    if (!session?.user || session.user.role !== "ADMIN") {
      return NextResponse.json(
        { success: false, message: "Unauthorized access" },
        { status: 401 }
      );
    }

    // 2. Get lead ID
    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { success: false, message: "Lead ID is required" },
        { status: 400 }
      );
    }

    // 3. Read request body
    const body = await request.json();
    const { status } = body;

    // 4. Validate status
    if (
      typeof status !== "string" ||
      !VALID_STATUSES.includes(status as LeadStatus)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid lead status",
          validStatuses: VALID_STATUSES,
        },
        { status: 400 }
      );
    }

    // 5. Update lead directly in MySQL using Prisma
    const updatedLead = await prisma.lead.update({
      where: { id },
      data: {
        status: status as LeadStatus,
      },
    });

    // 6. Return updated lead
    return NextResponse.json({
      success: true,
      message: "Lead status updated successfully",
      data: {
        ...updatedLead,
        budget: updatedLead.budget
          ? Number(updatedLead.budget)
          : null,
        movingDate: updatedLead.movingDate?.toISOString() ?? null,
        createdAt: updatedLead.createdAt.toISOString(),
        updatedAt: updatedLead.updatedAt.toISOString(),
      },
    });

  } catch (error: unknown) {
    console.error("UPDATE LEAD STATUS ERROR:", error);

    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2025"
    ) {
      return NextResponse.json(
        { success: false, message: "Lead not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: false, message: "Failed to update lead status" },
      { status: 500 }
    );
  }
}
