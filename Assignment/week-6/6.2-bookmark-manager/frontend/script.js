const API_URL = 'http://localhost:3001/bookmarks';

let showFavoritesOnly = false; // Default: Show all bookmarks

// Fetch bookmarks when the page loads
document.addEventListener('DOMContentLoaded', () => {
//   start here
    fetchBookmarks();
});

// Fetch bookmarks from the backend
function fetchBookmarks() {
    //  start here
    fetch(API_URL)
        .then(response => response.json())
        .then(
            data => {
                const bookmarkList = document.getElementById("bookmark-list")
                bookmarkList.innerHTML="";

                const filteredBookmarks = showFavoritesOnly ? data.bookmarks.filter( bookmark => bookmark.favorite) : data.bookmarks

                filteredBookmarks.forEach( bookmark => { addBookmarkToDOM(bookmark)})
            }
            // data => data.bookmarks.forEach(bookmark => { addBookmarkToDOM(bookmark)})
            )
        .catch(error => console.error('Error fetching bookmarks', error))
}

// Add a bookmark to the DOM
function addBookmarkToDOM(bookmark) {
    //  start here
    const bookmarkList = document.getElementById("bookmark-list")

    const bookmarkItem = document.createElement("li");
    bookmarkItem.classList.add("bookmark-item");
    bookmarkItem.setAttribute("data-id", bookmark.id)

    const url = document.createElement("span");
    // url.classList.add("")
    console.log(bookmark.url)
    url.textContent = `${bookmark.url} (${bookmark.category})`

    //favorite btn
    const favoriteButton = document.createElement("button")
    favoriteButton.classList.add("favorite-btn")
    favoriteButton.textContent = bookmark.favorite ? "Unfavorite":"Favorite"
    favoriteButton.addEventListener("click", () => toggleFavorite(bookmark.id, favoriteButton))

    // delete btn
    const deleteButton = document.createElement("button")
    deleteButton.classList.add("delete-btn");
    deleteButton.textContent = "Delete"

    deleteButton.addEventListener("click", ()=> deleteBookmark(bookmark.id))

    const buttons = document.createElement("div")
    buttons.classList.add("btns")
    bookmarkItem.appendChild(url);
    buttons.appendChild(favoriteButton)
    buttons.appendChild(deleteButton);
    bookmarkItem.appendChild(buttons);


    bookmarkList.appendChild(bookmarkItem)
}

// Add a new bookmark
document.getElementById('add-bookmark-btn').addEventListener('click', () => {
      //  start here
      const urlInput = document.getElementById("bookmark-url");
      const categoryInput = document.getElementById("bookmark-category");

      if( !urlInput || !categoryInput || urlInput.value.trim() === "" || categoryInput.value.trim() === "") {
        console.error('Please provide both URL and category.');
        return;
      }

      const newBookmark = { url: urlInput.value, category: categoryInput.value}

      fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newBookmark)
      })
        .then(response => response.json())
        .then(bookmark => {
            addBookmarkToDOM(bookmark);
            urlInput.value = ''
            categoryInput.value = ''
        })
        .catch(error => console.error('Error adding bookmark:', error))
});

// search
document.getElementById("search-btn").addEventListener("click", () => {
    const query = document.getElementById("search-input").value.trim();
    if(!query){
        alert("Please enter a search term.");
        return;
    }

    fetch(`${API_URL}/search?query=${query}`)
        .then(response => response.json())
        .then( data => {
            const bookmarkList = document.getElementById("bookmark-list")
            bookmarkList.innerHTML = '';
            data.bookmarks.forEach(bookmark => addBookmarkToDOM(bookmark))
        })
        .catch(error => console.error("Error searching bookmarks:", error));
})

// favorite bookmark
function toggleFavorite(id, button){
    fetch(`${API_URL}/${id}/favorite`, {
        method: 'PATCH',
    })
        .then(response => response.json())
        .then( data => {
            button.textContent = data.bookmark.favorite ? "Unfavorite": "Favorite"
        })
        .catch(error => console.error('Error updating favorite:', error));
}

document.getElementById("filter-favorites-btn").addEventListener("click", () => {
    showFavoritesOnly = !showFavoritesOnly;
    fetchBookmarks();

    document.getElementById("filter-favorites-btn").textContent = showFavoritesOnly ? "Show All" : "Show Favorites Only";
})

// Delete a bookmark
function deleteBookmark(id) {
     //  start here;
     fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
     })
        .then(() => {
            const bookmarkItem = document.querySelector(`[data-id='${id}']`);
            if (bookmarkItem) bookmarkItem.remove();

        })
        .catch(error => console.error('Error deleting bookmark:', error));

}