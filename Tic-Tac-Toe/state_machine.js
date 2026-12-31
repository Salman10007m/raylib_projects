const getStateMachine = (states, initialState) => {
    let currentState = states[initialState];

    const changeState = (state, data) => {
        const nextState = states[state];

        currentState = nextState;
        currentState.init(data);
    };

    return {
        changeState,
        update: (dt) => currentState.update(changeState, dt),
        draw: () => currentState.draw(),
    };
};

module.exports = { getStateMachine };
