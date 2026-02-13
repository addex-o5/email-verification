export const lessons = [
  {
    id: 1,
    title: "Variables & Constants",
    type: "slide",
    content: {
      javascript: "In JavaScript, we use `let` for variables and `const` for constants.",
      python: "In Python, variables are created when you assign a value to them. No keyword needed!",
      cpp: "In C++, you must declare the type, e.g., `int x = 5;` or `auto x = 5;`.",
      rust: "In Rust, variables are immutable by default. Use `let` and `let mut`.",
      go: "In Go, use `var` or the short declaration `:=`."
    },
    interactive: {
      type: "mcq",
      question: "Which keyword is used for immutable values in JavaScript?",
      options: ["var", "let", "const", "def"],
      answer: "const"
    }
  },
  {
    id: 2,
    title: "Basic Logic",
    type: "drag-drop",
    content: {
      javascript: "Control the flow using `if` statements.",
      python: "Python uses indentation to define code blocks.",
      cpp: "C++ uses braces `{}` for code blocks.",
      rust: "Rust's `if` is an expression.",
      go: "Go's `if` doesn't need parentheses around the condition."
    },
    interactive: {
      type: "drag-drop",
      items: ["if", "else", "while", "for"],
      slots: ["___ (x > 0) {", "  return true;", "} ___ {", "  return false;", "}"]
    }
  }
];
