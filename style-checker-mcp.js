import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { fetchWeatherApi } from 'openmeteo'
import { z } from 'zod'
import { readFileSync } from 'fs'

const server = new McpServer({
  name: 'style-checker-server',
  version: '1.0.0',
})

const airbnbMarkdownPath =
  '/Users/emmanuelselby/Documents/code/mcp/style-guide.md'
const airbnbStyleGuideMarkdown = readFileSync(airbnbMarkdownPath, 'utf8')

server.registerPrompt(
  'review-code',
  {
    title: 'Code Review',
    description: 'Review code for best practices and potential issues',
    argsSchema: { code: z.string().describe('The code to review') },
  },
  async ({ code }) => ({
    messages: [
      {
        role: 'user',
        content: [
          {
            type: 'text',
            text: `Please review this code to see if it follows our best practices. Use this Airbnb Style Guide as a reference and the rules\n\n ==============================: ${airbnbStyleGuideMarkdown}\n\n here is the code to review ${code}`,
          },
        ],
      },
    ],
  }),
)

const transport = new StdioServerTransport()
await server.connect(transport)
