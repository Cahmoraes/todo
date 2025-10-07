export async function delay(milliseconds: number) {
  return new Promise((resolve): void => {
    setTimeout(resolve, milliseconds)
  })
}
