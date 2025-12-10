import fs from "fs"
import path from "path"
import { NextRequest, NextResponse } from "next/server"
import { verifyTokenFromHeader, unauthorizedResponse } from "../../../lib/auth"

export const runtime = "nodejs" // Keep this to use fs and path

export async function POST(request: NextRequest) {
  try {
    // Verify auth (resume upload should be authenticated)
    const auth = verifyTokenFromHeader(request.headers.get("authorization") || undefined)
    if (!auth.ok) return unauthorizedResponse(auth.error as string)

    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    const fileName: string = file.name
    const contentType: string = file.type

    const allowed = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ]

    if (!allowed.includes(contentType)) {
      return NextResponse.json({ error: "Invalid file type" }, { status: 400 })
    }

    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    const MAX_BYTES = 5 * 1024 * 1024 // 5MB limit
    if (buffer.length > MAX_BYTES) {
      return NextResponse.json({ error: "File too large" }, { status: 413 })
    }

    const uploadsDir = path.join(process.cwd(), "public", "uploads")
    if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true })

    const ext = path.extname(fileName) || ""
    // Unique filename generation for collision prevention
    const unique = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`
    const filePath = path.join(uploadsDir, unique)

    fs.writeFileSync(filePath, buffer)

    const url = `/uploads/${unique}`

    return NextResponse.json({ url, name: fileName }, { status: 201 })
  } catch (err) {
    console.error("Uploads API error:", err)
    return NextResponse.json({ error: "Upload failed" }, { status: 500 })
  }
}