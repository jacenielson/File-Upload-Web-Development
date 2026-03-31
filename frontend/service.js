export const GetData = async() => {
    const response = await fetch("http://localhost:5071/somedata")
    const data = await response.json();
    return data;
}