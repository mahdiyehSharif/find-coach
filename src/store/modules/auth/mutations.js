export default {
  setUser(state, payload) {
    state.token = payload.token
    state.userId = payload.userId
    state.didAutoLout = false
  },
  setAutoLout(state) {
    state.didAutoLout = true
  },
}
