// function to caluculate the areaa of triangle 
function areaOfTriangle(base, height) {
    return (base * height) / 2;
}
// function to valuvatethte an mail addressfunction validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}       



// function to featch data from an api and log tha response
async function fetchData(url) {
    try {  
        const response = await fetch(url);
        const data = await response.json();
        console.log(data);
    } catch (error) {           
        console.error('Error fetching data:', error);