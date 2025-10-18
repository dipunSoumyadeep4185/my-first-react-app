import React from 'react'
import Card from './card'

const Section = () => {
  return (
    <>
      <div className="parent">
        <Card img='https://i.pinimg.com/474x/36/ff/72/36ff72fc8d310f1353ecb2e5862296ab.jpg' user='Amazon' span={5} dev='Senior UI/UX Designer' b1='Part-Time' b2='Senior Level' time='$120/hr' loc='Mumbai, India' />
        <Card img='https://i.imgur.com/5zqd0fc.png' user='Google' span={30} dev='Graphic Designer' b1='Part-Time' b2='Flexible Schedule' time='$150-220k' loc='Kochi, India' />
        <Card img='https://static.vecteezy.com/system/resources/previews/012/660/867/non_2x/dribbble-logo-on-transparent-isolated-background-free-vector.jpg' user='Dribble' span={18} dev='Senior Motion Designer' b1='Contract' b2='Remote' time='$85/hr' loc='Chennai, India' />
        <Card img='https://cdn3d.iconscout.com/3d/premium/thumb/figma-3d-icon-png-download-8412295.png' user='Figma' span={5} dev='UX Designer' b1='Full-Time' b2='In Office' time='$200-250k' loc='Bangalore, India' />
        <Card img='https://cdn-icons-png.flaticon.com/512/4494/4494647.png' user='Airbnb' span={5} dev='Junior UI/UX Designer' b1='Contract' b2='Remote' time='$100/hr' loc='Delhi, India' />
        <Card img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkxyBZRzTVRgJgsX6zCcmdq_fyLjkpJ6SqCQ&s' user='Apple' span={5} dev='Graphic Designer' b1='Full-Time' b2='Flexible Schedule' time='$85-120k' loc='Kerala, India' />
        <Card img='https://cdn-icons-png.freepik.com/512/5969/5969324.png' user='Uber' span={20} dev='UX Designer' b1='Full-Time' b2='In Office' time='$100/hr' loc='Visakhapatnam, India' />
        <Card img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0_OrL4zfbn69xn1lG7U9qSE1x-7V86_RltQ&s' user="Domno's" span={15} dev='Senior UI/UX Designer' b1='Part-Time' b2='In Office' time='$60/hr' loc='Bhopal, India' />
        <Card img='https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/dell-icon.png' user="Dell" span={5} dev='Junior UI/UX Designer' b1='Contract' b2='In Office' time='$100-150k' loc='Meerut, India' />
        <Card img='https://i.pinimg.com/1200x/61/49/06/6149068bc75957cf93f1821004a408be.jpg' user="redBus" span={2} dev='UX Designer' b1='Contract' b2='Remote' time='$50-80k' loc='Gurugram, India' />
      </div>
    </>
  )
}

export default Section
