import Navbar from "../components/Navbar";

function Widgets() {
    return (
        <main>
            <Navbar/>
            <div className="flex flex-col items-center">
                <div className="flex justify-between space-x-8 w-72 mt-4 bg-orange-500 border-b-4 border-amber-400 rounded-t-md">
                    <span>Fuel Calculator</span>
                    <span>X</span>
                </div>
                <div>
                    <div className="h-40 w-72 border-2 bg-yellow-200">
                        <ul className="flex flex-col divide-y-[1.5px] divide-yellow-300 text-left pl-2 text-sm space-y-4">
                            <li className="pt-4">47972</li>
                            <li className="pt-4">49521 14/9</li>
                            <li className="pt-4">49862 30/10. </li>
                        </ul>
                    </div>
                    <div className="h-62 w-72 border-2 bg-amber-700 ">
                        <ul className="flex flex-col text-left p-4 divide-y-[1.5px] divide-gray-300 space-y-4">
                            <li className="pt-4">Average per tank: 322 km</li>
                            <li className="pt-4">Average per liter: 26 km/L</li>
                            <li className="pt-4">Next Km fuel: 50182</li>
                            <li className="pt-4">Aproximate date: 10th december</li>
                        </ul>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default Widgets