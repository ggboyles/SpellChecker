// This is a simple spellchecker that uses dynamic programming
// to suggest closest words from a .txt file

// Outputs the top 10 closest words, along with their alignment penalty scores

let dictionary = [];
let dictionaryLoaded = false;

// Loads dictionary
fetch("dictionary.txt")
    .then(response => response.text())
    .then(text => {
        dictionary = text.split(/\r?\n/).filter(w => w.trim().length > 0);
        dictionaryLoaded = true;
    });

// Checks if character is vowel
function isVowel(c) {
    return "aeiouAEIOU".includes(c);
}

function penalty(a, b) {
    if (a === b) return 0;
    if (a === "-" || b === "-") return 2;       // Gap penatly
    if (isVowel(a) && isVowel(b)) return 1;     // Vowel-vowel mismtach
    if (!isVowel(a) && !isVowel(b)) return 1;   // Consonant-consonant mismtach
    return 3; // Vowel-consonant mismatch
}

// 
function alignmentScore(word1, word2) {
    const n = word1.length, m = word2.length;
    const dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));

    // Setups gap penalties
    for (let i = 1; i <= n; i++) dp[i][0] = i * 2;
    for (let j = 1; j <= m; j++) dp[0][j] = j * 2;

    // Fills rest of table
    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= m; j++) {
            const match = dp[i - 1][j - 1] + penalty(word1[i - 1], word2[j - 1]);
            const deleteOp = dp[i - 1][j] + 2;  
            const insertOp = dp[i][j - 1] + 2;

            dp[i][j] = Math.min(match, deleteOp, insertOp);
        }
    }

    return dp[n][m];
}

// Checks input and finds closest match
function checkSpelling() {
    if (!dictionaryLoaded) {
        alert("dictionary.txt still loading...");
        return;
    }

    const input = document.getElementById("wordInput").value.trim().toLowerCase();

    if (input.length === 0) {
        document.getElementById("results").innerHTML = "";
        document.getElementById("suggestionsTitle").style.display = "none";
        return;
    }

    document.getElementById("suggestionsTitle").style.display = "block";

    const results = [];

    // Compares inout to each word in dictionary
    for (const word of dictionary) {
        const score = alignmentScore(input, word.toLowerCase());
        results.push({ word, score });
    }

    results.sort((a, b) => a.score - b.score);

    const best10 = results.slice(0, 10);
    displayResults(best10);
}

function displayResults(list) {
    const ul = document.getElementById("results");
    ul.innerHTML = "";

    for (const item of list) {
        const li = document.createElement("li");
        li.textContent = `${item.word} - ${item.score}`;
        ul.appendChild(li);
    }
}
