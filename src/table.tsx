"use client"
import react, { useState } from 'react';
import styles from './table.module.scss';
//import { GETRoles } from '../src/app/role';
//import { GETPermission } from '../src/app/permission'

/* interface Role {
    id: string;
    name: string;
    description?: string;
}

interface Permission {
    id: string;
    name: string;
    description?: string;
    group?: string;
} */
/* const getRoles = async () => {
  const response = await fetch("http://localhost:3000/api/roles", {
    cache: "no-cache",
  });
  const roles = await response.json();
  return roles;
}; */
/* console.log("table comp");
const roles = await GETRoles();
const permission = await GETPermission();
console.log("roles", roles);
console.log("Permissions", permission);

export default function TableComp() {
    return (
        <>
            {roles.map((role: any) => (
                <div>
                    <table>
                        <tr>
                            <th>{role.name}</th>
                        </tr>
                        {permission.map((perm: any) => (
                            <tr>
                                <th>{perm.name}</th>
                                <button>Grant</button>
                            </tr>

                        ))}
                    </table>
                </div>
            ))}

        </>
    );
 */
export default function TableComp() {
    const [permColor, setPermColor] = useState('green')
    function togglePermission(id: any) {
        
        setPermColor(permColor === 'green' ? 'red' : 'green');
        document.getElementById(id).className = permColor === 'green' ? styles.reject : styles.accept;
        
    }

    return (
        <>
        <div>
            <table>
                <tbody>
                <tr>
                    <th></th>
                    <th>Permission 1</th>
                    <th>Permission 2</th>
                </tr>
                <tr>
                    <th>Role 1</th>
                    <td>item 1 <button id='btn1' className={permColor == 'green' ? styles.reject : styles.accept} onClick={(e) => togglePermission('btn1')}>Grant/Deny</button></td>
                    <td>item 2 <button id='btn2' className={permColor == 'green' ? styles.reject : styles.accept} onClick={(e) => togglePermission('btn2')}>Grant/Deny</button></td>
                </tr>
                <tr>
                    <th>Role 2</th>
                    <td>item 3 <button className={permColor == 'green' ? styles.reject : styles.accept} onClick={togglePermission}>Grant/Deny</button></td>
                    <td>item 4 <button className={permColor == 'green' ? styles.reject : styles.accept} onClick={togglePermission}>Grant/Deny</button></td>
                </tr><tr>
                    <th>Role 2</th>
                    <td>item 5 <button className={permColor == 'green' ? styles.reject : styles.accept} onClick={togglePermission}>Grant/Deny</button></td>
                    <td>item 6 <button className={permColor == 'green' ? styles.reject : styles.accept} onClick={togglePermission}>Grant/Deny</button></td>
                </tr>
                </tbody>
            </table>
        </div>
        </>
    )
}