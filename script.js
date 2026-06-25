document.addEventListener('DOMContentLoaded', function() {
const colorBox = document.getElementById('color-box')
const changeColorBtn = document.getElementById('change-color-btn')

function getRandomColor() {
const arr = new Uint8Array(3)
crypto.getRandomValues(arr)
return 'rgb(' + arr[0] + ', ' + arr[1] + ', ' + arr[2] + ')'
}

changeColorBtn.addEventListener('click', function() {
colorBox.style.backgroundColor = getRandomColor()
})
})