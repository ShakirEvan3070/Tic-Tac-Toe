const Reset = ({gameState,onReset}) => {
    if(gameState === gameState.inProgress){
        return;
    }
    return (
        <button onClick={onReset} className="reset-button">
          Reset  
        </button>
    );
};

export default Reset;