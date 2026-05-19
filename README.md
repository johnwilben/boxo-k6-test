# Boxo Queueing System - Performance Test (k6)

This repository contains the load testing scripts used to validate the new **Boxo Queueing Feature** before its official demo. The goal is to simulate traffic thresholds and ensure the queueing logic triggers correctly under heavy load.

## 🚀 Requirements Tested
1. **Capacity Trigger:** Queue activates once the storefront limit is reached.
2. **Redirection:** Users are routed to `/queue` if over capacity, or proceed to storefront normally.
3. **Session Persistence:** Users maintain or lose their spot based on connection state.

## 🛠️ Prerequisites
Before running the tests, ensure you have **k6** installed on your local machine:

- **macOS (Homebrew):** `brew install k6`
- **Windows (Chocolatey):** `choco install k6`
- **Docker:** `docker pull grafana/k6`

## 🏃 How to Run the Test

### 1. Smoke Test (10 Concurrent Users)
Use this to check if the script runs properly without stressing the target environment.
```bash
k6 run boxo_queue_test.js