import { prisma } from "../../../../lib/db";
import { NextResponse } from "next/server";

// 1. Silme İşlemi (DELETE)
export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    await prisma.todo.delete({ where: { id } });
    return NextResponse.json({ message: "Başarıyla silindi" });
  } catch (error) {
    return NextResponse.json({ error: "Silme hatası" }, { status: 500 });
  }
}

// 2. Güncelleme İşlemi (PUT) - Tamamlandı/Yapılacak
export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const { status } = await req.json();
    const updated = await prisma.todo.update({
      where: { id },
      data: { status }
    });
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: "Güncelleme hatası" }, { status: 500 });
  }
}