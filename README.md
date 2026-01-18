# Global Text Translator

A React + Vite application that translates text using the Google Translate API via a secure Node.js backend.

## Features

-   **Secure Backend**: Node.js + Express proxy to hide API keys.
-   **Frontend**: React + Vite for a fast and responsive UI.
-   **Translation**: Supports multiple languages using Google Translate API.

## Prerequisites

-   Node.js (v14 or higher)
-   npm

## Setup

1.  **Clone the repository** (if not already done).
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Configure Environment Variables**:
    -   The project uses a `.env` file for configuration.
    -   Ensure you have a `.env` file in the root directory with your RapidAPI key:
        ```env
        RAPIDAPI_KEY=your_rapidapi_key_here
        ```

## Running the Project

To run both the backend server and the frontend development server concurrently:

```bash
npm run dev
```

-   **Frontend**: http://localhost:5173
-   **Backend**: http://localhost:5000

## API Endpoint

### `POST /translate`

Translates text to the target language.

**Request Body:**
```json
{
  "text": "Hello world",
  "targetLanguage": "es"
}
```

**Response:**
Returns the translation data from Google Translate API.
