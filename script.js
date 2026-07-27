
const output = document.getElementById("output");

    async function createPost() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              title: "My First Post",
              body: "This is the body of the post.",
              userId: 1
            })
          }
        );

        if (!response.ok) {
          throw new Error("Failed to create post.");
        }

        const data = await response.json();

        output.textContent =
          "POST Successful!\n\n" + JSON.stringify(data, null, 2);

      } catch (error) {
        output.textContent = "Error: " + error.message;
      }
    }


        // PUT
    // =========================
    async function updatePost() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts/1",
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              id: 1,
              title: "Updated Title",
              body: "This post has been completely updated.",
              userId: 1
            })
          }
        );

        if (!response.ok) {
          throw new Error("Failed to update post.");
        }

        const data = await response.json();

        output.textContent =
          "PUT Successful!\n\n" + JSON.stringify(data, null, 2);

      } catch (error) {
        output.textContent = "Error: " + error.message;
      }
    }

    async function patchPost() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts/1",
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              title: "Partially Updated Title"
            })
          }
        );

        if (!response.ok) {
          throw new Error("Failed to patch post.");
        }

        const data = await response.json();

        output.textContent =
          "PATCH Successful!\n\n" + JSON.stringify(data, null, 2);

      } catch (error) {
        output.textContent = "Error: " + error.message;
      }
    }

