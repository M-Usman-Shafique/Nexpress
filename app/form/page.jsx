"use client"
function Form() {
  const handleGoogle = (e) => {
    e.preventDefault();
    const query = e.target.query.value;
    const url = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    window.open(url, '_blank');
  };

  const handleYoutube = (e) => {
    e.preventDefault();
    const query = e.target.query.value;
    const url = `https://www.youtube.com/search?search_query=${encodeURIComponent(query)}`;
    window.open(url, '_blank');
  };

  return (
<>
<form onSubmit={handleGoogle} className="mt-52 text-center">
      <input id="google" type="text" name="query" className="h-10 w-96 text-black px-4" placeholder="Google"/>
      <button type="submit" className="h-10 px-4 text-white bg-blue-500">Search</button>
    </form>

    <form onSubmit={handleYoutube} className="my-16 text-center">
      <input id="youtube" type="text" name="query" className="h-10 w-96 text-black px-4" placeholder="YouTube"/>
      <button type="submit" className="h-10 px-4 text-white bg-red-500">Search</button>
    </form>
</>
  );
}

export default Form;
