// pages/json-html.js

export default function JsonHtmlExample() {
  // Your JSON object
  const myData = {
    name: "John Doe",
    age: 30,
    hobbies: ["reading", "traveling", "coding"],
  };

  return (
    <div>
      <h1>User Info</h1>

      {/* Display JSON on the page */}
      <pre>{JSON.stringify(myData, null, 2)}</pre>

      {/* Embed JSON in HTML safely */}
      <script
        id="user-data"
        type="application/json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(myData) }}
      />
    </div>
  );
}
