// writing logic for debounce function

let currentClock;

function searchBackEnd () {
    console.log("request sent to backend !")
}

function debouncedSearchBackEnd () {
    console.log("debounced")
    clearTimeout(currentClock)
    currentClock = setTimeout( searchBackEnd, 30); // 30ms clock start 
}

debouncedSearchBackEnd()
debouncedSearchBackEnd()
debouncedSearchBackEnd()
debouncedSearchBackEnd()
debouncedSearchBackEnd()
debouncedSearchBackEnd()
debouncedSearchBackEnd()