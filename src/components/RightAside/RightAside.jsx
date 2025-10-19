
import QZone from './QZone';
import FindOnUs from './FindOnUs';
import LoginWith from './LoginWith';

function RightAside() {
  return (
    <div>
      {/* login with  */}
     <LoginWith/>
      {/* Find us on  */}
     <FindOnUs/>
      {/* {Q-Zone} */}
      <QZone/>
    </div>
  )
}

export default RightAside