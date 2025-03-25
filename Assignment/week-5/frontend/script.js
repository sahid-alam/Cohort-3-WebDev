let isSigningUp = false;

// signup 
document.getElementById("signup-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (isSigningUp) return;
    isSigningUp = true;

    const email = document.getElementById("signup-email").value;
    const password = document.getElementById("signup-password").value;

    try {
        const response = await fetch('http://localhost:3000/user/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({email, password}),
        })

        const result = await response.json();
        isSigningUp = false;

        if(response.ok){
            document.getElementById('response-message').innerText = result.message || 'Signup successful, please sign in';
            document.getElementById('signup-container').style.display = 'none';
            document.getElementById('signin-container').style.display = 'block';
        } else {
            document.getElementById('response-message').innerText = result.message || 'Signup failed';
        }
        // Clear input fields
        document.getElementById("signup-email").value = "";
        document.getElementById("signup-password").value = "";


    } catch (error) {
        isSigningUp = false;
        document.getElementById('response-message').innerText = 'Error during signup';
    }
})

// signin
document.getElementById("signin-form").addEventListener("submit", async (e)=> {
    e.preventDefault();

    const email = document.getElementById('signin-email').value;
    const password = document.getElementById('signin-password').value;

    try {
        const response = await fetch('http://localhost:3000/user/signin',{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password })
        })
        const result = await response.json();

        if(response.ok){
            localStorage.setItem('token', result.token);
            document.getElementById('signin-container').style.display = 'none';
            document.getElementById('todo-container').style.display = 'block';
            document.getElementById('response-message').innerHTML = 
                `Logged in successfully. <a href="#" id="logout-link">Logout</a>`;

            loadTodos();

            // event listner for logout
            //use settime out
            document.getElementById('logout-link').addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.removeItem('token'); // Clear token
                document.getElementById('todo-container').style.display = 'none';
                document.getElementById('signin-container').style.display = 'block';
                document.getElementById('response-message').innerText = '';
            })

            // Clear input fields
            document.getElementById("signin-email").value = "";
            document.getElementById("signin-password").value = "";
        } else {
            document.getElementById('response-message').innerText = result.message || 'Signin failed';
        }
    } catch (error) {
        document.getElementById('response-message').innerText = 'Error during signin';
    }
})

// Adding Todo
let isAddingTodo = false;

document.getElementById("todo-form").addEventListener("submit", async (e)=>{
    e.preventDefault();
    if(isAddingTodo) return;
    isAddingTodo = true;

    const todoInput = document.getElementById('todo-input');
    const todoText = todoInput.value.trim();
    if(!todoText){
        isAddingTodo = false;
        return;
    }

    const token = localStorage.getItem('token');

    try {
        const response = await fetch('http://localhost:3000/todo', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({title: todoText})
        });

        const result = await response.json();

        isAddingTodo = false;

        if(response.ok){
            todoInput.value = '';
            loadTodos();
        } else{
            console.error(result.message);
        }
    } catch (error) {
        isAddingTodo = false;
        console.error('Error adding todo:', error);
        document.getElementById('response-message').innerText = 'Error adding todo.';
    }
})

// loading todo

async function loadTodos(){
    const token = localStorage.getItem('token')
    try {
        const response = await fetch('http://localhost:3000/todo', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
            }
        })

        const { todo } = await response.json();

        const todoList = document.getElementById('todo-list');
        todoList.innerHTML = '';

        todo.forEach(todo => {
            const li = document.createElement('li');
            li.textContent = todo.title;

            if (todo.completed) {
                li.style.textDecoration = 'line-through';
                li.style.textDecorationColor = 'red';


            }

            const completeButton = document.createElement('button');
            completeButton.textContent = 'Complete';
            completeButton.onclick = () => {
                completeTodo(todo._id, !todo.completed);
            };

            if (!todo.completed) {
                li.appendChild(completeButton);
            }

            todoList.prepend(li);
        });
    } catch (error) {
        console.error('Error loading todos:', error);
    }
}

async function completeTodo(id, completed) {
    const token = localStorage.getItem('token');
    try {
        await fetch(`http://localhost:3000/todo/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({ completed})
        })
        loadTodos();

    } catch (error) {
        console.error('Error completing todo:', error);
    }
}

// move between signin signip
document.getElementById('show-signin').addEventListener("click", (e)=>{
    e.preventDefault();
    document.getElementById('signup-container').style.display = 'none';
    document.getElementById('signin-container').style.display = 'block';
})

document.getElementById('show-signup').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('signin-container').style.display = 'none';
    document.getElementById('signup-container').style.display = 'block';
});
