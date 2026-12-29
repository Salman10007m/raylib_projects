const getStateMachine = (states, initialState) => {
    let currentState = states[initialState];

    const changeState = (name, data) => {
        const nextState = states[name];

        currentState = nextState;
        currentState.init(data);
    };

    currentState.init();

    return {
        changeState,
        update: (dt) => currentState.update(dt, changeState),
        draw: () => currentState.draw(),
    };
};

module.exports = { getStateMachine };
