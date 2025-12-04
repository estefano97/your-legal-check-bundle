function Header() {
    return (
        <header className="bg-white shadow-lg px-5 lg:px-10  py-4 flex justify-between items-center">
            <h1 className="lg:text-3xl text-2xl font-bold text-blue-900">LegalCheck</h1>

            <nav className="space-x-4 text-sm lg:text-md text-gray-600">
                <a href="#how-it-works" className="hover:text-blue-600">How it works</a>
                <a href="#privacy" className="hover:text-blue-600">Privacy</a>
                <a href="#contact" className="hover:text-blue-600">Contact</a>
            </nav>
        </header>

    );
}

export default Header;