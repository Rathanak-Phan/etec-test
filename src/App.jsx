
import './App.css'
import Header from './components/Header'
import State from './components/State'
import User from './components/User'

function App() {
  const users = [
    {
      id: 1,
      name: "Kimmean",
      gender: "male",
      image: "https://i.pinimg.com/736x/8b/1a/f8/8b1af871b2fbfae24e4cdcddb0b4af7f.jpg"
    },
    {
      id: 2,
      name: "Draboth",
      gender: "male",
      image: "https://i.pinimg.com/736x/8b/1a/f8/8b1af871b2fbfae24e4cdcddb0b4af7f.jpg"
    },
    {
      id: 3,
      name: "Sothearak",
      gender: "male",
      image: "https://i.pinimg.com/736x/8b/1a/f8/8b1af871b2fbfae24e4cdcddb0b4af7f.jpg"
    },
    {
      id: 4,
      name: "Kimmean",
      gender: "male",
      image: "https://i.pinimg.com/736x/8b/1a/f8/8b1af871b2fbfae24e4cdcddb0b4af7f.jpg"
    },
    {
      id: 5,
      name: "Draboth",
      gender: "male",
      image: "https://i.pinimg.com/736x/8b/1a/f8/8b1af871b2fbfae24e4cdcddb0b4af7f.jpg"
    },
  ]
  

  return (
    <>
      <Header username={"Kimmean-123"} email={"kimmean@gmail.com"}/>
      <main>
        <div className='w-screen h-screen'>
          <h1 className='text-center my-10 text-3xl font-bold'>Main content</h1>

          <User users={users}/>
        </div>
      </main>
      <State />
      <footer>
        <div className='w-screen h-[200px] flex justify-center items-center'>

          <h1>Footer</h1>
        </div>
      </footer>
    </>
  )
}

export default App

/*
  - git int
  - git add .
  - git commit -m "Test github"
  - git branch -M etec
  - git remote
  - git push origin etec
*/ 
