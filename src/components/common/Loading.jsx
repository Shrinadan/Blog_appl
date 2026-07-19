import React from 'react';
import { Spinner } from 'react-bootstrap';

const Loading = ({ message = 'Loading...' }) => {
    return (
        <div className="d-flex flex-column align-items-center justify-content-center py-5 my-5">
            <Spinner animation="border" variant="primary" />
            <p className="mt-3 text-muted">{message}</p>
        </div>
    );
};

export default Loading;