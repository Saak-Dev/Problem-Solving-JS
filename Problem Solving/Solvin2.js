function letterOccurrence(word) {

    
    if (typeof word !== 'string' || !/^[a-zA-Z]+$/.test(word)) {
        console.log("Error");
        return;
    }

    const letterCounts = {};

    const lowerWord = word.toLowerCase();
    for (let letter of lowerWord) {
        if (letterCounts[letter]) {
            letterCounts[letter]++;
        } else {
            letterCounts[letter] = 1;
        }
    }

    return letterCounts;
}


console.log(letterOccurrence("Caesar42"));  
console.log(letterOccurrence("Caesar"));    
console.log(letterOccurrence("AAbaBa"));    
