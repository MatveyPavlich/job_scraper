import http from 'node:http'
import { serveStatic } from './utils/serveStatic.js'
import { sendResponse } from './utils/sendResponse.js'
import crypto from 'node:crypto'

const PORT = 8000
const __dirname = import.meta.dirname

async function readJsonBody(req) {
  let body = ''

  for await (const chunk of req) {
    body += chunk
  }

  return JSON.parse(body)
}

const jobListings = []

const server = http.createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/api/jobs') {
    sendResponse(
      res,
      200,
      'application/json',
      JSON.stringify({
        jobs: jobListings
      })
    )

    return
  }

  if (req.method === 'POST' && req.url === '/api/jobs') {
    const { jobName } = await readJsonBody(req)

    const jobListing = {
      id: crypto.randomUUID(),
      title: jobName,
      createdAt: new Date().toISOString()
    }

    jobListings.push(jobListing)

    sendResponse(
      res,
      201,
      'application/json',
      JSON.stringify({
        jobs: jobListings
      })
    )

    return
  }

  await serveStatic(req, res, __dirname)
})

server.listen(PORT, () => console.log(`server running on port: ${PORT}`))
