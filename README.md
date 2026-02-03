# Key Exchange Visualizer

A clean, interactive web application to verify and visualize **Diffie-Hellman Key Exchange** (specifically X25519).

## Overview

This project demonstrates how two parties, **Alice** and **Bob**, can generate their own private/public key pairs and derive a shared secret that is mathematically identical, without ever exchanging their private keys.

## Features

- **Split Screen UI**: Dedicated panels for Alice and Bob to simulate two distinct parties.
- **Real-time Key Generation**: Uses the Web Crypto API (`X25519`) to generate secure key pairs.
- **Shared Secret Derivation**: Instantly calculates and displaying the shared secret once both public keys are available.
- **Dark Mode Support**: Fully responsive UI that adapts to your system's light or dark theme preference.
- **Visual Feedback**: visual confirmation when secrets match.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Cryptography**: Native [Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API)

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/brainDensed/KeyEx.git
   cd KeyEx
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Run the development server**
   ```bash
   pnpm dev
   ```

4. **Open in Browser**
   Navigate to `http://localhost:3000` to see the application.

## How it Works

1. **Alice** generates a key pair (Private Key A, Public Key A).
2. **Bob** generates a key pair (Private Key B, Public Key B).
3. The app simulates the exchange of Public Keys.
4. **Alice** calculates `Shared Secret = ECDH(Private A, Public B)`.
5. **Bob** calculates `Shared Secret = ECDH(Private B, Public A)`.
6. Both derived secrets are displayed, proving they are identical.
