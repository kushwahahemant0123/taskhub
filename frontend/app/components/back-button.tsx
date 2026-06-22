import React from 'react'
import { Button } from './ui/button'
import { useNavigate } from 'react-router'



const BackButton = () => {
    const navigate = useNavigate();
    return (
        <Button
            variant="outline"
            size="sm"
            onClick={() => navigate(-1)}
            className="p-4 mr-4"
        >
            ← Back
        </Button>
    )
}

export default BackButton