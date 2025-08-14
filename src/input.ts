export type KeyState = {
	forward: boolean
	backward: boolean
	left: boolean
	right: boolean
	boost: boolean
	brake: boolean
}

export function createKeyState(): KeyState {
	const state: KeyState = {
		forward: false,
		backward: false,
		left: false,
		right: false,
		boost: false,
		brake: false,
	}

	const onDown = (e: KeyboardEvent) => {
		switch (e.code) {
			case 'KeyW': state.forward = true; break
			case 'KeyS': state.backward = true; break
			case 'KeyA': state.left = true; break
			case 'KeyD': state.right = true; break
			case 'ShiftLeft':
			case 'ShiftRight': state.boost = true; break
			case 'Space': state.brake = true; break
		}
	}
	const onUp = (e: KeyboardEvent) => {
		switch (e.code) {
			case 'KeyW': state.forward = false; break
			case 'KeyS': state.backward = false; break
			case 'KeyA': state.left = false; break
			case 'KeyD': state.right = false; break
			case 'ShiftLeft':
			case 'ShiftRight': state.boost = false; break
			case 'Space': state.brake = false; break
		}
	}
	window.addEventListener('keydown', onDown)
	window.addEventListener('keyup', onUp)
	return state
}