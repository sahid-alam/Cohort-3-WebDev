let bookmarks = []; // in memory space
let currentId = 1;

export async function addBookmark(req,res,next){
// write here
    try {
        const { category, url } = req.body

        if(!category || !url) {
            return res.status(400).json({ message: 'Category and Url are required'})
        }

        const newBookmark = { id: currentId++, category, url, favorite: false}
        console.log(newBookmark)
        bookmarks.push(newBookmark)
        return res.status(201).json(newBookmark)
    } catch (error) {
        return res.status(500).json({ error: "An error occurred while adding the bookmark" })
    }
}

export async function deleteBookmark(req,res,next){
// write here
    try {
        const id = parseInt(req.params.id, 10)
        const bookmarkIndex = bookmarks.findIndex( mark => mark.id == id )
        // Return Value of findIndex : The index of the first element that passes the test. Otherwise -1.
        if ( bookmarkIndex == -1){
            return res.status(404).json({ error: "Bookmark not found" })
        }
        bookmarks.splice(bookmarkIndex,1)
        return res.status(200).json({ message: 'Bookmark deleted successfully', bookmarks });
    } catch (error) {
        return res.status(500).json({ error: "An error occurred while deleting the bookmark" })
    }
}

export async function getAllBookmarks(req,res,next){
// write here
    try {
        res.json({ bookmarks})
    } catch (error) {
        return res.status(500).json({ error })
    }
}

export async function searchBookmarks(req,res,next){
    // write here
        try {
            const { query } = req.query // get query from req url
            console.log("Received search query:", query); // Debug log
            console.log("Existing bookmarks:", bookmarks); // Check if bookmarks exist
            if(!query){
                return res.status(400).json({ error: "Search query is required" })
            }

            // Filter bookmarks by category or URL (case insensitive)
            const filteredBookmarks = bookmarks.filter(bookmark => 
                ( bookmark.category.trim().toLowerCase().includes(query.toLowerCase()) ||
                bookmark.url.trim().toLowerCase().includes(query.toLowerCase()) )
            )

            console.log("Filtered bookmarks:", filteredBookmarks); // Debug log

            return res.status(200).json({ bookmarks: filteredBookmarks})
        } catch (error) {
            return res.status(500).json({ error: "An error occurred while searching bookmarks" });
    }
}

export async function toggleFavorite(req,res,next){
    // write here
        try {
            const { id } = req.params
            const bookmark = bookmarks.find( mark => mark.id == id )

            if(!bookmark) {
                return res.status(404).json({ error: "Bookmark not found" })
            }

            bookmark.favorite = !bookmark.favorite

            return res.status(200).json({ message: "Bookmark updated", bookmark });
        } catch (error) {
            return res.status(500).json({ error: "An error occurred while updating the bookmark" });
        }
}