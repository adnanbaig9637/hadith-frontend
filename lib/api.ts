// API service for backend communication

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8009'

// Request/Response types matching backend models
export interface QueryRequest {
  query: string
  top_k?: number
}

export interface QueryResponse {
  answer: string
  top_k: number
}

export class APIError extends Error {
  constructor(
    message: string,
    public status?: number,
    public details?: any
  ) {
    super(message)
    this.name = 'APIError'
  }
}

/**
 * Query the Hadith RAG engine
 * @param query - The user's question
 * @param top_k - Number of top results to retrieve (default: 10)
 * @returns Promise with the AI-generated answer
 */
export async function queryHadith(
  query: string,
  top_k: number = 10
): Promise<QueryResponse> {
  try {
    const response = await fetch(`${API_URL}/query`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        top_k,
      } as QueryRequest),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new APIError(
        errorData.detail || `HTTP error! status: ${response.status}`,
        response.status,
        errorData
      )
    }

    const data: QueryResponse = await response.json()
    return data
  } catch (error) {
    if (error instanceof APIError) {
      throw error
    }
    
    // Network or other errors
    if (error instanceof TypeError) {
      throw new APIError(
        'Unable to connect to the backend. Please ensure the server is running.',
        undefined,
        error
      )
    }
    
    throw new APIError(
      'An unexpected error occurred while querying the hadith database.',
      undefined,
      error
    )
  }
}
