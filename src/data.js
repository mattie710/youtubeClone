export const API_KEY = 'AIzaSyBSIuTQOuQI5j5yjNkQ03ZUy94oGW9N-WY'

export const value_converter = (value) =>{
    if(value>=1000000)
    {
        return Math.floor(value/1000000)+"M"
    }
    else if(value>=1000)
    {
        return Math.floor(value/1000)+"K"
    }
    else{
        return value;
    }
}