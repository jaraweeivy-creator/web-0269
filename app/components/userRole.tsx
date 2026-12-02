export default function UserRole({ role }) {
    let content = '';
    if(role === 'Administrator'){
        content = 'ADMIN';
    }else if (role === 'Staff'){
        content = 'STAFF';
    }else if (role === 'Customer'){
        content = 'CUSTOMER';
    }else {
        content = 'GUEST';
    }

    return (
        <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
              {content}
        </span>

            
       
    );
}