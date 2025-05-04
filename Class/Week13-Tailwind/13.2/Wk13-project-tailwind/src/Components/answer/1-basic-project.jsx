// sm, md, lg, xl, 2xl

export function SidebarClass1() {
    return <div className="flex">
        <div className="transition-all ease-in-out duration-400 bg-red-200 w-64 -translate-x-full md:translate-x-0  h-screen ">
            Sidebar
        </div>
        {/* flex 1 all the space it can take or w-full */}
        <div className="transition-all ease-in-out duration-400 bg-green-200 h-screen">
            Content
        </div>
    </div>
}