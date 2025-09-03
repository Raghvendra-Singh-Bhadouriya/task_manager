const Footer = () => {
    return(
        <>
        <footer className="backdrop-blur-sm bg-gray-300 text-gray-300/50 py-6 mt-10 shadow-2xl">
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
        
                <h2 className="text-xl font-bold text-black"><span className="text-red-500">Task</span>Manager</h2>

                <p className="mt-4 md:mt-0 text-sm text-gray-900 underline">Built by Raghvendra Singh Bhadouriya</p>

                <p className="mt-4 md:mt-0 text-sm text-gray-900">
                    © {new Date().getFullYear()} Task Manager. All rights reserved.
                </p>
            </div>
        </footer>
        </>
    )
}

export default Footer;