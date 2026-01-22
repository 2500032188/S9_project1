import React from 'react'

function Master() {
    return (
        <div>
           
            <table>
                <tr>
                    <td colspan={2}><h1>Registration Form</h1></td>
                    <td></td>
                </tr>
                <tr>
                    <td>User name</td>
                    <td><input type="text" width="15px"></input></td>
                </tr>
                 <tr>
                    <td>Password</td>
                    <td><input type="text" width="15px"></input></td>
                </tr>
                <tr>
                    <td> Retype password</td>
                    <td><input type="text" width="15px"></input></td>
                </tr>
                <tr>
                    <td>Add</td>
                    <td><input type="text" width="15px"></input></td>
                </tr>
                
            </table>


        </div>
    )
}

export default Master
