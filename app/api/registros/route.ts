import { connectDB } from '@/lib/mongodb'
import { RegistroModel } from '@/models/Registro'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  await connectDB()
  const body = await req.json()

  try {
    const registro = await RegistroModel.create(body)
    return NextResponse.json(registro, { status: 201 })
  } catch (err) {
    console.error('Error guardando registro:', err)
    return NextResponse.json(
      { error: 'No se pudo guardar el registro' },
      { status: 400 }
    )
  }
}

export async function GET() {
  await connectDB()

  const registros = await RegistroModel.find().sort({ createdAt: -1 })

  return NextResponse.json(registros)
}
