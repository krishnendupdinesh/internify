import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import DomainCard from '../components/DomainCard'
import InternshipCard from '../components/InternshipCard'
import { getDomains, getInternships } from '../services/api'

const Home = () => {

    const [domains, setDomains] = useState([])
    const [internships, setInternships] = useState([])
    const [selectedDomain, setSelectedDomain] = useState(null)

    const [loadingDomains, setLoadingDomains] = useState(false)
    const [loadingInternships, setLoadingInternships] = useState(false)

    const [errorDomains, setErrorDomains] = useState(null)
    const [errorInternships, setErrorInternships] = useState(null)

    // domains-fetching 
    useEffect(() => {
        const fetchDomains = async () => {
            try {
                setLoadingDomains(true)
                const data = await getDomains()
                setDomains(data.filter((d) => d.isActive))
            } catch (err) {
                setErrorDomains("Failed to load domains")
            } finally {
                setLoadingDomains(false)
            }
        }

        fetchDomains()
    }, [])

    //  internship-fetching
    const handleDomainClick = async (id) => {
        try {
            setSelectedDomain(id)
            setLoadingInternships(true)
            setErrorInternships(null)

            const data = await getInternships(id)
            setInternships(data)

        } catch (err) {
            setErrorInternships("Failed to load internships")
        } finally {
            setLoadingInternships(false)
        }
    }

    return (
        <div className="bg-gray-50 min-h-screen">

            <Navbar />
            <Hero />

            {/* DOMAIN SECTION*/}

            <div className="max-w-7xl mx-auto px-6">

                <h2 className="text-2xl font-bold text-center mt-16">
                    Select Your <span className="text-blue-500">Domain!</span>
                </h2>

                <p className="text-center text-gray-500 mt-2 mb-10">
                    We’ll curate the internship list based on your study field to find the perfect match.
                </p>

                {loadingDomains && <p className="text-center">Loading domains...</p>}
                {errorDomains && <p className="text-center text-red-500">{errorDomains}</p>}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {domains.map((domain) => (
                        <DomainCard
                            key={domain._id}
                            domain={domain}
                            onClick={() => handleDomainClick(domain._id)}
                            isSelected={selectedDomain === domain._id}
                        />
                    ))}
                </div>

            </div>

            {/*intern section*/}

            {selectedDomain && (
                <div className="max-w-7xl mx-auto px-6 mt-16 pb-16">

                    {loadingInternships && <p>Loading internships...</p>}
                    {errorInternships && <p className="text-red-500">{errorInternships}</p>}

                    {!loadingInternships && !errorInternships && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {internships.map((item) => (
                                <InternshipCard key={item._id} item={item} />
                            ))}
                        </div>
                    )}

                </div>
            )}

        </div>
    )
}

export default Home