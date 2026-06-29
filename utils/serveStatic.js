import path from 'node:path'
import fs from 'node:fs/promises'
import { sendResponse } from './sendResponse.js'

const MIME_TYPES = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.js': 'text/javascript',
}

export async function serveStatic(req, res, baseDir) {
  const publicDir = path.join(baseDir, 'public')
  const urlPath = req.url === '/' ? '/index.html' : req.url
  const filePath = path.join(publicDir, urlPath)
  const contentType = MIME_TYPES[path.extname(filePath)] || 'application/octet-stream'

  try {
    const content = await fs.readFile(filePath)
    sendResponse(res, 200, contentType, content)
  } catch (err) {
    console.log(err)
    sendResponse(res, 404, 'text/plain', 'Not found')
  }
}
