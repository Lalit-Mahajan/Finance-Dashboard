function SummaryCard({ title, amount, icon, color }) {
    return (
        <div className={`card p-4 text-white ${color}`}>
            <div className="d-flex justify-content-between">
                <div>
                    <h6>{title}</h6>
                    <h2>₹{amount}</h2>
                </div>
                <i className={`bi ${icon} fs-1`}></i>
            </div>
        </div>
    );
}

export default SummaryCard;