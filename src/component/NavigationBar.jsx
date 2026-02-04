import MenuBar from "./MenuBar";
import NavigationElement from "./NavigationElement";
import SearchBar from "./SearchBar";

function NavigationBar() {
    return (
        <ul className="w-full fixed top-0 flex justify-center bg-fb-bg-card border-fb-bg-hover h-14 space-x-2">
            <SearchBar />
            <NavigationElement />
            <NavigationElement />
            <NavigationElement />
            <NavigationElement />
            <NavigationElement />
            <MenuBar />
        </ul>
    );
}

export default NavigationBar;
