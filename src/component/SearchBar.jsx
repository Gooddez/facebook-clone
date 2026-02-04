function SearchBar() {
    return (
        <div className="absolute left-2 flex space-x-2 p-2 w-[320px]">
            <img src="./src/assets/Facebook_Logo.png" alt="Logo" className="w-10"/>
            <label htmlFor="search-box" className="flex bg-fb-input rounded-full text-center w-60">
                <input id="search-box" type="text" placeholder="Search Facebook" className="relative left-7 grow h-full focus:outline-none" />
            </label>
        </div>
    );
}

export default SearchBar;
