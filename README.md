# WhatsApp Business AI Chatbot for 𖤐𓂀𝕭LACKTEMPES𝕿𓂀𖤐

This project provides a production-ready Node.js application for a WhatsApp Business AI Chatbot designed to embody the unique personality of 𖤐𓂀𝕭LACKTEMPES𝕿𓂀𖤐. It integrates with the Meta WhatsApp Business Cloud API and uses an OpenAI-compatible AI model to generate responses, naturally weaving in affiliate marketing opportunities.

## Features

*   **Personality Mimicry:** Chats as 𖤐𓂀𝕭LACKTEMPES𝕿𓂀𖤐, friendly, welcoming, creative, strategic, passionate about gaming/football/tech/AI, casual, direct, community-focused, and enjoys dark fantasy themes.
*   **Multi-task Community Brand Bot:** Acts as an all-in-one bot for community engagement.
*   **Affiliate Marketing Integration:** Naturally suggests affiliate products/links when relevant to the conversation.
*   **WhatsApp Business Cloud API:** Connects seamlessly with Meta's official API for reliable messaging.
*   **OpenAI-Compatible AI:** Utilizes AI models for dynamic and personalized responses.
*   **Production-Ready:** Designed for easy deployment and scalability.

## Project Structure

```
whatsapp-ai-bot/
├── src/
│   ├── controllers/
│   │   └── whatsapp.controller.js    # Handles webhook verification and incoming messages
│   ├── routes/
│   │   └── whatsapp.routes.js        # Defines API routes for WhatsApp webhook
│   ├── services/
│   │   ├── ai.service.js             # Manages AI interactions and personality logic
│   │   └── whatsapp.service.js       # Handles sending messages via WhatsApp API
│   └── index.js                    # Main application entry point
├── data/
│   └── affiliates.json             # Stores affiliate product information
├── .env.example                    # Example environment variables file
├── .gitignore                      # Git ignore file
└── package.json                    # Project dependencies and scripts
```

## Setup Guide: Connecting to WhatsApp Business Cloud API (Meta)

To get your chatbot running, you'll need to set up your Meta Developer account and configure the WhatsApp Business Platform. Follow these steps:

1.  **Create a Meta Developer Account:**
    *   Go to [Meta for Developers](https://developers.facebook.com/) and create an account if you don't have one.

2.  **Create a New Meta App:**
    *   From your Meta Developer dashboard, click on 
"Create App".
    *   Choose the app type (e.g., "Business") and follow the prompts to create your app.

3.  **Add WhatsApp Product to Your App:**
    *   In your newly created app dashboard, navigate to "Products" on the left sidebar.
    *   Find "WhatsApp" and click "Set up."

4.  **Configure WhatsApp Business Account:**
    *   Follow the steps to link or create a WhatsApp Business Account. You'll get a temporary phone number and a test user.
    *   **Important:** Note down your `PHONE_NUMBER_ID` and a temporary `WHATSAPP_TOKEN` (this token is temporary and will expire; you'll need to generate a permanent one for production).

5.  **Set up Webhooks:**
    *   In the WhatsApp section of your app dashboard, go to "Configuration" under "Webhooks."
    *   Click "Edit" next to "Callback URL" and enter your deployed application's URL followed by `/webhook` (e.g., `https://your-app-url.com/webhook`).
    *   Set a `VERIFY_TOKEN`. This should be a random string that you will also configure in your `.env` file.
    *   Subscribe to the following webhook fields: `messages`.

6.  **Generate a Permanent Access Token (for Production):**
    *   The temporary token provided by Meta expires in 24 hours. For a production environment, you need to generate a permanent System User Access Token. Refer to Meta's official documentation for detailed steps on how to do this.

## Configuration

1.  **Environment Variables:**
    *   Copy the `.env.example` file to `.env`:
        ```bash
        cp .env.example .env
        ```
    *   Edit the `.env` file with your specific credentials:
        *   `WHATSAPP_TOKEN`: Your WhatsApp Business API access token (permanent for production).
        *   `PHONE_NUMBER_ID`: The ID of your WhatsApp phone number.
        *   `VERIFY_TOKEN`: The token you set up in the Meta Webhooks configuration.
        *   `API_VERSION`: The Meta Graph API version (e.g., `v20.0`).
        *   `AI_API_KEY`: Your OpenAI-compatible API key.
        *   `AI_BASE_URL`: The base URL for your OpenAI-compatible API (e.g., `https://api.openai.com/v1`).
        *   `AI_MODEL`: The AI model to use (e.g., `gpt-4o`).
        *   `PORT`: The port your Node.js application will listen on (default: `3000`).
        *   `APP_URL`: The public URL of your deployed application.

2.  **Affiliate Links Configuration:**
    *   Edit the `data/affiliates.json` file to customize your affiliate products and links.
    *   Each entry in the JSON array should have:
        *   `keywords`: An array of strings. If any of these keywords are found in a user's message (case-insensitive), the bot will consider suggesting this affiliate product.
        *   `product`: A short name for the product.
        *   `link`: The affiliate URL.
        *   `description`: A brief description that the AI can use to understand the product.

    Example:
    ```json
    [
        {
            "keywords": ["gaming", "headset"],
            "product": "Pro Gaming Headset",
            "link": "https://your-affiliate-link.com/gaming-headset",
            "description": "High-quality audio for immersive gaming."
        }
    ]
    ```

## Deployment Instructions

This Node.js application can be deployed to various cloud platforms. Here's a general guide:

1.  **Prerequisites:**
    *   Node.js installed on your server.
    *   A public-facing URL for your application (e.g., using a service like Ngrok for local testing, or a cloud provider like Heroku, Vercel, AWS, Google Cloud, etc.).

2.  **Clone the Repository:**
    ```bash
    git clone <your-repo-url>
    cd whatsapp-ai-bot
    ```

3.  **Install Dependencies:**
    ```bash
    npm install
    ```

4.  **Set Environment Variables:**
    *   Ensure your `.env` file is correctly configured on your deployment environment. Most cloud providers have a way to manage environment variables.

5.  **Start the Application:**
    ```bash
    npm start
    ```

    For local development with auto-restarts:
    ```bash
    npm run dev
    ```

6.  **Expose Your Application (if local):**
    *   If you are testing locally, you will need a tool like [Ngrok](https://ngrok.com/) to expose your local server to the internet so Meta can send webhooks to it.
    *   Run `ngrok http 3000` (if your app is running on port 3000) and use the `https` forwarding URL as your `APP_URL` in `.env` and in the Meta Webhooks configuration.

## Running the Bot

Once deployed and configured, your bot will automatically:

*   Listen for incoming WhatsApp messages via the webhook.
*   Process messages using the AI service, incorporating your personality and checking for affiliate opportunities.
*   Send responses back to the user via the WhatsApp Business Cloud API.

Enjoy your new 𖤐𓂀𝕭LACKTEMPES𝕿𓂀𖤐 AI Chatbot!
