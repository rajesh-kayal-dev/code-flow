export const LANGUAGES = [
  { id: "javascript", label: "JavaScript" },
  { id: "typescript", label: "TypeScript" },
  { id: "python", label: "Python" },
  { id: "java", label: "Java" },
  { id: "html", label: "HTML" },
  { id: "css", label: "CSS" },
]

export const CODE_BOILERPLATES = {
  javascript: `// JavaScript Playground\n// Write your code here and click RUN!\n\nconsole.log("Hello, CodeFlow Studio!");\n\nconst greet = (name) => {\n  console.log(\`Ready to build something amazing, \${name}?\`);\n};\n\ngreet("Developer");`,
  
  typescript: `// TypeScript Playground\ninterface User {\n  id: number;\n  name: string;\n}\n\nconst user: User = {\n  id: 1,\n  name: "Developer"\n};\n\nconsole.log("User:", user);`,
  
  python: `# Python Execution (Coming Soon)\ndef greet(name):\n    return f"Hello, {name}!"\n\nprint(greet("Developer"))`,
  
  java: `// Java Execution (Coming Soon)\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, Java!");\n    }\n}`,
  
  html: `<!-- HTML Preview (Coming Soon) -->\n<!DOCTYPE html>\n<html>\n<body>\n  <h1>Hello, Web Developer!</h1>\n</body>\n</html>`,
  
  css: `/* CSS Styling (Coming Soon) */\nbody {\n  background: #1a1a1a;\n  color: #fff;\n}`
}

export const DEFAULT_LANGUAGE = "javascript"
export const DEFAULT_CODE = CODE_BOILERPLATES.javascript
