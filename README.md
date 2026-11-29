# MaalCheck

**A voice-first delivery verification tool for Kirana stores.**

MaalCheck helps small shopkeepers verify supplier deliveries against their original orders and invoices. It identifies quantity and pricing discrepancies before the shopkeeper approves payment.

## Live Demo

- **Live Application:** [[Add Vercel deployment link](https://maal-check.vercel.app/)]
- **Demo Video:** [Add YouTube video link]

## Problem

Small retail shopkeepers often rely on manual checking when receiving goods from suppliers. Differences between ordered quantities, delivered quantities, and invoiced amounts can go unnoticed, resulting in unnecessary financial losses.

MaalCheck simplifies this process through voice-based data entry and automated comparison.

## Features

- **Voice-first input:** Record orders, deliveries, and invoice details using voice dictation through Wispr Flow.
- **Information extraction:** Extract supplier names, product names, quantities, units, and prices from natural-language sentences.
- **Delivery verification:** Compare ordered, delivered, and invoiced quantities.
- **Discrepancy detection:** Identify potential billing discrepancies and display a cost breakdown.
- **Supplier communication:** Generate editable messages to communicate discrepancies with suppliers.
- **Delivery history:** Save and review previous delivery records.
- **Dashboard:** View delivery statistics and recent activity.
- **Multilingual interface:** Supports English, Hindi, Marathi, and Kannada interface languages.

## How It Works

1. The shopkeeper records the original order using voice dictation.
2. MaalCheck extracts and displays the order details for confirmation.
3. The shopkeeper enters the actual delivered quantity and invoice details.
4. MaalCheck compares the three sets of information.
5. Potential discrepancies are highlighted with a financial breakdown.
6. The shopkeeper can generate a message for the supplier and save the delivery record.

## Technology Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- i18next
- Lucide React
- Browser LocalStorage
- Wispr Flow for external voice dictation
- Docker and Nginx for containerized deployment

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/YOUR-USERNAME/MaalCheck.git
```

Navigate to the project directory:

```bash
cd MaalCheck
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Docker Deployment

MaalCheck can also be started using Docker Compose.

Prerequisite: Docker Desktop or Docker Engine with Docker Compose.

Build and start the application:

```bash
docker compose up --build
```

Access the application:

```text
http://localhost:3000
```

Stop the application:

```bash
docker compose down
```

## Voice Input

MaalCheck uses Wispr Flow as an external voice dictation tool. Users dictate information into the application's text fields, where the resulting transcript is processed by MaalCheck's extraction logic.

The current extraction system supports English and commonly used romanized Hindi/Hinglish number expressions. Voice transcription language depends on the configuration of the external dictation tool.

## Data Storage

Delivery records are stored locally in the browser using LocalStorage. The current prototype does not use a centralized database or cloud synchronization.

## Project Status

MaalCheck is a working prototype developed for the Wispr x Scalar Hackathon under the theme **Livelihoods and Small Business**.

The prototype focuses on making delivery verification simpler, faster, and more accessible for small retail shopkeepers.

## License

This project is developed as a hackathon prototype. Add an appropriate open-source license if you intend to distribute or reuse the code under specific terms.