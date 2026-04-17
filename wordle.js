///set variables for answer and the guesses
//hardcoded as per instructions
const ANSWER = "MOODY";
const GUESSES = ["MIGHT", "FLOOD", "STRAY", "", "", ""]; // 6 rows, first 3 filled

// determines the status of each letter in a full word
// handles double letters correctly using targetCount map
function getStatus(guess, answer) {
    const result = new Array(5).fill("absent");    // start all 5 as absent by default
    const targetArr = answer.split("");            // split answer into array for comparison
    const guessArr = guess.split("");               // split guess into array for comparison
    const targetCount = {};                       // map to track remaining unmatched letters (no double counting)

    // count how many of each letter are in the answer
    targetArr.forEach(c => targetCount[c] = (targetCount[c] || 0) + 1);

    // first pass: mark correct positions (right letter, right spot)
    guessArr.forEach((char, i) => {
        if (char === targetArr[i]) {
            result[i] = "correct";
            targetCount[char]--;  // reduce count so this letter cant be matched again
        }
    });

    // second pass: mark present (right letter, wrong spot)
    guessArr.forEach((char, i) => {
        if (result[i] !== "correct") {          // skip positions already marked correct
            if (targetCount[char] > 0) {        // letter exists but in wrong spot
                result[i] = "present";
                targetCount[char]--;            // reduce count so it cant be matched again
            }
        }
    });
    return result; // returns array like ["correct", "absent", "present", "absent", "absent"]
}

// Tile Component - Using Destructuring (Slide 303) - changed to JSX... replaced React.createElement(...) with HTML-like tags like <div> ... </div>.
function Tile({ letter, status }) {  
    // How this works: React automatically passes an object containing all attributes to the component. 
    // Instead of writing props.letter, the { letter, status } syntax "grabs" those specific values 
    // and makes them variables that can be used immedietly. 
    // Inside the className, the { } tells React to combine the word "tile" with whatever is stored in the status variable (like "correct" or "absent").
    // Inside the div, {letter} tells React to print the actual character (like "M") instead of literally printing the word "letter".
    return (
        <div className={`tile ${status}`}>
            {letter}
        </div>
    );
} 

// Row Component (Slide 314)
function Row({ word }) {
    // split word into letters, or create empty 5-slot array if no word
    const letters = word ? word.split("") : ["", "", "", "", ""];
    // calculate results against answer (instructions: "calculate and display results")
    const result = word ? getStatus(word, ANSWER) : ["", "", "", "", ""];

    return (
        <div className="row">
            {/* use .map() with index for unique key (Slide 312) */}
            {letters.map((char, i) => (
                <Tile key={i} letter={char} status={result[i]} />
            ))}
        </div>
    );
}

// Keyboard Component - (Instructions: An on-screen keyboard)
function Keyboard() {
    const letters = "QWERTYUIOPASDFGHJKLZXCVBNM".split("");
    const allGuessed = GUESSES.join("");

    return (
        <div className="keyboard">
            {letters.map((char) => {
                // Determine if key has been used in guesses to set background color
                let keyStatus = "";
                if (allGuessed.includes(char)) {
                    GUESSES.forEach(guess => {
                        if (guess.includes(char)) {
                            const res = getStatus(guess, ANSWER);
                            const idx = guess.split("").indexOf(char);
                            keyStatus = res[idx];
                        }
                    });
                }
                return (
                    <div key={char} className={`key ${keyStatus}`}>
                        {char}
                    </div>
                );
            })}
        </div>
    );
}

// Main App Component (Slide 297 - Create element usual but wrap in function)
function App() {
    // Slide 308 - Style expressions go in curly braces
    return (
        <div>
            <h1>WORDLE REDUX</h1>
            {/* Generating the array using map (Slide 312) */}
            <div className="board">
                {GUESSES.map((word, i) => (
                    <Row key={i} word={word} />
                ))}
            </div>
            <h2 style={{fontSize: '1rem', color: '#b39ddb', marginTop: '20px'}}>USED LETTERS</h2>
            <Keyboard />
        </div>
    );
}

// Render to the Page (Slide 265 & 308)
const myroot = ReactDOM.createRoot(document.getElementById("myapp"));
myroot.render(<App />);

//Notes on Array Mapping & Unique Keys for me
//In the Row component: {letters.map((char, i) => <Tile key={i} ... />)}
//In the App component: {GUESSES.map((word, i) => <Row key={i} ... />)}
//.map() loops through the 6 guesses. For every word it finds, it returns a <Row /> component.
//The key={i} uses the index number (0, 1, 2...) to give React a unique ID for every row. This is how React keeps the "Virtual DOM" organized.