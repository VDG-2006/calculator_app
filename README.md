# Calculator App

A lightweight, browser-based calculator built with vanilla HTML, CSS, and JavaScript. It features a dual-display interface, chained arithmetic operations, decimal and leading-zero handling, and full keyboard support without relying on `eval()`.

## Features

- **Core Arithmetic:** Addition (`+`), subtraction (`-`), multiplication (`*`), and division (`/`).
- **Chained Calculations:** Evaluates running totals seamlessly when entering multiple operations in sequence (e.g., `2 + 3 + 4`).
- **Mid-Expression Operator Switching:** Pressing a new operator before typing the second number updates the active operator cleanly.
- **Dual Read-Only Display:** Separate input expression and output result fields (`readonly` to prevent focus/typing conflicts).
- **Input Safeguards:**
  - Blocks duplicate decimal points within the same number.
  - Automatically prepends `0` when starting a number with `.` (e.g., `.5` becomes `0.5`).
  - Strips unnecessary leading zeros.
  - Displays `"Cannot divide by 0"` when dividing by zero.
- **Editing Controls:** Single-character backspace (`DEL`) and full reset (`AC`).
- **Keyboard Support:** Shared event handling between mouse clicks and keyboard shortcuts.

## Keyboard Shortcuts

| Key | Action |
| :--- | :--- |
| `0` – `9`, `.` | Enter digits and decimal point |
| `+`, `-`, `*`, `/` | Perform arithmetic operations |
| `Enter` or `=` | Evaluate the expression |
| `Backspace` | Delete the last digit (`DEL`) |
| `Escape` | Clear all inputs and reset (`AC`) |

## Project Structure

```text
calculator_app/
├── index.html   # Calculator markup, dual display, and keypad layout
├── styles.css   # Styling for the calculator body, displays, and buttons
├── script.js    # State management, arithmetic logic, and event listeners
└── README.md    # Project documentation