# Python Faded Parsons Problems

This website presents two five-question Faded Parsons sets, records hidden
line/blank mismatch counts, elapsed time, and each answer in localStorage, and exports one JSON file per set.

## Running the website

To run locally:

```
npm install
npm run dev
```

## Deploying the website

This website can be deployed anywhere since it's entirely static, and is currently deployed on Github Pages. You can enable Pages on your own fork of the repo to host on Github.

## Adding a new problem

Add a YAML file to `parsons_probs` with `problem_description`, `code_lines`, and
`blank_answers`, then add its name to the appropriate set in `js/main.js`.
