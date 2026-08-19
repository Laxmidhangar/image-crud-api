const imageContainer = document.getElementById("imageContainer");

const imageForm = document.getElementById("imageForm");

const submitBtn = document.getElementById("submitBtn");

let editId = null;

async function getImages() {
  try {

    const response = await fetch(
      "http://localhost:5000/api/images"
    );

    const images = await response.json();

    imageContainer.innerHTML = "";

    images.forEach((item) => {
      createImageCard(item);
    });

  } catch (error) {

    console.log("Get Error:", error);

  }
}


function createImageCard(item) {

  const card = document.createElement("div");

  card.className = "card";

  card.innerHTML = `
    <img src="${item.image}" alt="${item.title}">

    <h2>${item.title}</h2>

    <button class="updateBtn">
      Update
    </button>

    <button class="deleteBtn">
      Delete
    </button>
  `;

  const deleteBtn =
    card.querySelector(".deleteBtn");

  deleteBtn.addEventListener("click", async () => {

    try {

      const response = await fetch(
        `http://localhost:5000/api/images/${item._id}`,
        {
          method: "DELETE"
        }
      );

      const data = await response.json();

      if (response.ok) {

        card.remove();

        alert("Image deleted successfully!");

      } else {

        alert(data.message);

      }

    } catch (error) {

      console.log("Delete Error:", error);

    }

  });


  const updateBtn =
    card.querySelector(".updateBtn");

  updateBtn.addEventListener("click", () => {

    document.getElementById("title").value =
      item.title;

    document.getElementById("image").value =
      item.image;

    editId = item._id;

    submitBtn.textContent = "Update Image";

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });


  imageContainer.appendChild(card);
}

imageForm.addEventListener(
  "submit",
  async (event) => {

    event.preventDefault();


    const title =
      document.getElementById("title").value;

    const image =
      document.getElementById("image").value;

    if (editId) {

      try {

        const response = await fetch(
          `http://localhost:5000/api/images/${editId}`,
          {
            method: "PUT",

            headers: {
              "Content-Type": "application/json"
            },

            body: JSON.stringify({
              title,
              image
            })
          }
        );


        const data = await response.json();


        if (response.ok) {

          alert("Image updated successfully!");

          imageForm.reset();

          editId = null;

          submitBtn.textContent = "Add Image";

          getImages();

        } else {

          alert(data.message);

        }

      } catch (error) {

        console.log("Update Error:", error);

      }

      return;
    }

    try {

      const response = await fetch(
        "http://localhost:5000/api/images",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            title,
            image
          })
        }
      );


      const data = await response.json();


      if (response.ok) {

        createImageCard(data);

        alert("Image added successfully!");

        imageForm.reset();

      } else {

        alert(data.message);

      }

    } catch (error) {

      console.log("Post Error:", error);

    }

  }
);


getImages();