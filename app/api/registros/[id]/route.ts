import { connectDB } from '@/lib/mongodb'
import { RegistroModel } from '@/models/Registro'
import mongoose from 'mongoose'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  await connectDB()
  const { id } = await params

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: 'ID inválido' }, { status: 400 })
  }

  const registro = await RegistroModel.findById(id)

  if (!registro) {
    return NextResponse.json(
      { error: 'Registro no encontrado' },
      { status: 404 }
    )
  }

  return NextResponse.json(registro)
}
