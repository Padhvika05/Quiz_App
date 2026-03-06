// Easy Questions
const easy = [
{
question: "HTML stands for?",
options: [
"Hyper Text Markup Language",
"Home Tool Markup Language",
"Hyperlinks Text Mark Language",
"Hyper Tool Multi Language"
],
answer: 0
},
{
question: "Which company developed React?",
options: [
"Google",
"Meta",
"Microsoft",
"Amazon"
],
answer: 1
},
{
question: "CSS is used for?",
options: [
"Styling webpages",
"Programming logic",
"Database",
"Server"
],
answer: 0
},
{
question: "Which symbol is used for single line comments in JavaScript?",
options: [
"//",
"#",
"<!-- -->",
"**"
],
answer: 0
},
{
question: "Which HTML tag is used for images?",
options: [
"img",
"image",
"src",
"pic"
],
answer: 0
},
{
question: "Which language runs in the browser?",
options: [
"Java",
"C",
"Python",
"JavaScript"
],
answer: 3
},
{
question: "Which HTML tag is used for a hyperlink?",
options: [
"link",
"a",
"href",
"url"
],
answer: 1
},
{
question: "Which CSS property changes text color?",
options: [
"text-color",
"color",
"font-color",
"background"
],
answer: 1
},
{
question: "Which HTML tag creates a line break?",
options: [
"lb",
"br",
"break",
"line"
],
answer: 1
},
{
question: "Which HTML tag creates a paragraph?",
options: [
"p",
"para",
"text",
"pg"
],
answer: 0
}
];


// Medium Questions
const medium = [
{
question: "Which React hook is used for state management?",
options: [
"useData",
"useState",
"useFetch",
"useStore"
],
answer: 1
},
{
question: "JSX stands for?",
options: [
"JavaScript XML",
"Java Syntax Extension",
"JSON XML",
"JavaScript Extend"
],
answer: 0
},
{
question: "Which function renders React app to DOM?",
options: [
"renderDOM()",
"ReactDOM.render()",
"React.start()",
"React.mount()"
],
answer: 1
},
{
question: "React is mainly used for?",
options: [
"Database",
"User Interface",
"Networking",
"Operating System"
],
answer: 1
},
{
question: "Which hook is used for side effects?",
options: [
"useRun",
"useEffect",
"useLoop",
"useChange"
],
answer: 1
},
{
question: "Props in React are?",
options: [
"Mutable",
"Read-only",
"Functions",
"Variables"
],
answer: 1
},
{
question: "React components start with?",
options: [
"Uppercase letter",
"Lowercase letter",
"Number",
"Symbol"
],
answer: 0
},
{
question: "Which keyword creates a React component?",
options: [
"class",
"component",
"function",
"Both class and function"
],
answer: 3
},
{
question: "React is maintained by?",
options: [
"Google",
"Meta",
"Microsoft",
"Amazon"
],
answer: 1
},
{
question: "React apps are created using?",
options: [
"create-react-app",
"react-start",
"npm-react",
"start-react"
],
answer: 0
}
];


// Hard Questions
const hard = [
{
question: "Virtual DOM improves?",
options: [
"Performance",
"Security",
"Storage",
"Network speed"
],
answer: 0
},
{
question: "Which hook avoids unnecessary re-renders?",
options: [
"useRef",
"useState",
"useLoop",
"useData"
],
answer: 0
},
{
question: "React is a?",
options: [
"Library",
"Framework",
"Language",
"Compiler"
],
answer: 0
},
{
question: "Which prop is required for lists in React?",
options: [
"key",
"id",
"value",
"index"
],
answer: 0
},
{
question: "React follows which architecture?",
options: [
"Component-based",
"Layered",
"Pipeline",
"Monolithic"
],
answer: 0
},
{
question: "Which hook is used for memoization?",
options: [
"useMemo",
"useRef",
"useCache",
"useMap"
],
answer: 0
},
{
question: "Which hook returns a mutable reference?",
options: [
"useRef",
"useState",
"useMemo",
"useLoop"
],
answer: 0
},
{
question: "Which hook optimizes performance for functions?",
options: [
"useEffect",
"useMemo",
"useCallback",
"useRef"
],
answer: 2
},
{
question: "React fragments are written as?",
options: [
"<></>",
"<fragment>",
"<div>",
"<section>"
],
answer: 0
},
{
question: "React uses which syntax extension?",
options: [
"JSX",
"XML",
"HTML",
"CSS"
],
answer: 0
}
];


// Export object (ESLint friendly)
const questions = {
easy,
medium,
hard
};

export default questions;