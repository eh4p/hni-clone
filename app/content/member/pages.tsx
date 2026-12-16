import type { ContentProps } from "../routes";
import { Column, ContainerRow, TextBlock } from "@/app/components/Sections";
import { Sidebar } from "@/app/components/PageFrame";
import Image from "next/image";
import Link from "next/link";
import Carousel from "@/app/components/Carousel";
type MemberProps = Partial<ContentProps> & { arabic?: boolean };
export function MemberAbdallahRamzy({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Abdallah Ramzy"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/ld-experts-ar/">
              <span>L&amp;D Experts</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/66767.jpg" alt="Abdullah Ramzy" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        L&amp;D Manager{" "}
      </div>
    </MemberProfile>
  );
}
export function MemberAbdullahAlduraywish({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Abdullah Alduraywish"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/operations/">
              <span>Operations</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/06/665.jpg" alt="Abdullah Alduraywish" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        Project Coordinator
      </div>
    </MemberProfile>
  );
}
export function MemberAhmedRabie({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Ahmed Rabie"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/ld-experts-ar/">
              <span>L&amp;D Experts</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/009.jpg" alt="Ahmed Rabie" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        L&amp;D Consultant
      </div>
    </MemberProfile>
  );
}
export function MemberAmiraGohnim({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Amira Gohnim"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <span>
              <Link href="/member_cat/ld-experts-ar/">
                <span>L&amp;D Experts</span>
              </Link>
            </span>
            ,{" "}
            <span>
              <Link href="/member_cat/rd/">
                <span>R&amp;D</span>
              </Link>
            </span>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/098.jpg" alt="Amira Ghoneim" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        R&amp;D Head{" "}
      </div>
    </MemberProfile>
  );
}
export function MemberAmrAbdelaziz({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Amr Abdelaziz"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/sales/">
              <span>sales</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/098y.jpg" alt="Amr Abd El Aziz" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        Senior Regional Business Development Manager
      </div>
    </MemberProfile>
  );
}
export function MemberAndrewMayo({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Andrew Mayo"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/advisors/">
              <span>Advisors</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/88.jpg" alt="Andrew Mayo" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        <span style={{ color: "#993366" }}>
          <strong>Board Advisor</strong>
        </span>{" "}
        has many years of experience in developing people and organizations, both as a Leader of Learning in an
        international company and through twenty years of consultancy. He is the author of several books, including
        “Creating a Learning and Development Strategy”, “The Power of Learning,” and “Understanding HR Return on
        Investment”. For the last 23 years, he has been a part-time Professor of Human Capital Management at Middlesex
        University, UK. Not an academic by background, his previous experience was all in international companies, and
        he was originally trained as a chemical engineer. He spent 15 years as a part-time Programme Director for
        in-company leadership programmes at London Business School, and has worked extensively in the Middle East,
        particularly Saudi Arabia. More recently, Andrew has held Chairperson positions in charities and educational
        Trusts. He is a Chartered Member of the Institute of Personnel and Development and also has an accounting
        qualification. A passionate advocate of the power of learning, Andrew combines this with an equal interest in
        being able to show how it increases the effectiveness of organisations and furthers their mission and goals.
      </div>
    </MemberProfile>
  );
}
export function MemberAsmaaRefaat({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Asmaa Refaat"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/hr/">
              <span>HR</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/9ه9ه.jpg" alt="Asmaa Refaat" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        Senior Talent Development Partner
      </div>
    </MemberProfile>
  );
}
export function MemberAvainshIyer({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Avainsh Iyer "
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/fianance/">
              <span>Fianance</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/7787.jpg" alt="Avinash Iyer " />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        Senior Accountant
      </div>
    </MemberProfile>
  );
}
export function MemberAyaEmad({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Aya Emad"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/ld-experts-ar/">
              <span>L&amp;D Experts</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/776.jpg" alt="Aya Emad" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        L&amp;D Specialist
      </div>
    </MemberProfile>
  );
}
export function MemberAymanRizk({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Ayman Rizk"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/hr/">
              <span>HR</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/6778.jpg" alt="Ayman Rizk" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        Regional Senior HR Manager{" "}
      </div>
    </MemberProfile>
  );
}
export function MemberEngyBarakat({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Engy Barakat"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/marcom/">
              <span>Marcom</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/مخ09.jpg" alt="Engy Barakat" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        Motion Graphic Designer
      </div>
    </MemberProfile>
  );
}
export function MemberGerogeMourkus({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Geroge Mourkus"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/resources/">
              <span>Resources</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/3343.jpg" alt="Geroge Mourkus" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        Resources Senior Specialist{" "}
      </div>
    </MemberProfile>
  );
}
export function MemberHananNagi({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="HANAN NAGI"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/ceo/">
              <span>CEO</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2022/04/1121.jpg" alt="HANAN NAGI" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9">
        CEO
      </div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        <div className="section-row layout-row row top-row design-f46b441">
          <Column className="col-md-12">
            <TextBlock className="design-31c9290">
              <p>
                CEO of HNI, is a renowned expert in the human resources and learning and development field with over 20
                years of experience. She rose through the ranks, holding various positions in managing training
                functions before founding her company.
              </p>
              <p>
                Hanan is a lifelong learner and advocate of continuous growth, with a focus on delivering unique and
                gamified learning experiences through her passionate and committed team of professionals.
              </p>
              <p>
                For the past 13 years, Hanan has been leading the charge in revolutionizing the HR and L&amp;D industry
                and is known for her writing in popular publications and appearances on TV as an L&amp;D expert. Her
                exceptional work has earned her recognition, including the Dubai Government Excellence Award.
              </p>
            </TextBlock>
          </Column>
        </div>
      </div>
    </MemberProfile>
  );
}
export function MemberHebaMohamed({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Heba Mohamed"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/marcom/">
              <span>Marcom</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/2214.jpg" alt="Heba Mohamed" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        Senior Graphic Designer
      </div>
    </MemberProfile>
  );
}
export function MemberHendHegazy({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Hend Hegazy"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/fianance/">
              <span>Fianance</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/899.jpg" alt="Hend Hegazy" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">Accountant</div>
    </MemberProfile>
  );
}
export function MemberHosamFawzy({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Hosam Fawzy"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/operations/">
              <span>Operations</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/3224.jpg" alt="Hossam Fawzy" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        Senior Project Manager{" "}
      </div>
    </MemberProfile>
  );
}
export function MemberMaiSami({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Mai Sami"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/ld-experts-ar/">
              <span>L&amp;D Experts</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/3w3e.jpg" alt="Mai Sami" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        L&amp;D Senior Specialist
      </div>
    </MemberProfile>
  );
}
export function MemberMarwaSamy({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Marwa Samy"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/operations/">
              <span>Operations</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/2323.jpg" alt="Marwa Samy" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        Project Management Associate
      </div>
    </MemberProfile>
  );
}
export function MemberMarwanAboleila({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Marwan Aboleila"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/marcom/">
              <span>Marcom</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/3434.jpg" alt="Marwan Abo Leila" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        Digital Marketing Specialist{" "}
      </div>
    </MemberProfile>
  );
}
export function MemberMaryamElgaby({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Maryam Elgaby"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/ld-experts-ar/">
              <span>L&amp;D Experts</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/ثصيق.jpg" alt="Maryam Elgaby" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        L&amp;D Consultant
      </div>
    </MemberProfile>
  );
}
export function MemberMennaNashaat({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Menna Nashaat"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/ld-experts-ar/">
              <span>L&amp;D Experts</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/78790.jpg" alt="Menna Nashat" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        {" "}
        L&amp;D Senior Specialist
      </div>
    </MemberProfile>
  );
}
export function MemberMernaMedhat({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Merna Medhat"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/proposal/">
              <span>Proposal</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={
        <Column className="order-md-last m-b-lg col-md-5">
          <div className="block-image design-f9cf86b"></div>
        </Column>
      }
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        L&amp;D Consultant
      </div>
    </MemberProfile>
  );
}
export function MemberMernaTerny({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Merna Terny"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/proposal/">
              <span>Proposal</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/wws.jpg" alt="Mirna Terny" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        L&amp;D Specialist{" "}
      </div>
    </MemberProfile>
  );
}
export function MemberMohamedAbdallah({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Mohamed Abdallah"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/ld-experts-ar/">
              <span>L&amp;D Experts</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/4545.jpg" alt="Mohamed Abdallah" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        Instructional Designer -Project Based
      </div>
    </MemberProfile>
  );
}
export function MemberMohamedGamal({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Mohamed Gamal"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/e-learning/">
              <span>E-Learning</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/1121.jpg" alt="Mohamed Gamal" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        E-Learning quality control{" "}
      </div>
    </MemberProfile>
  );
}
export function MemberMonaShaheen({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Mona Shaheen"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/ld-experts-ar/">
              <span>L&amp;D Experts</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/عععع.jpg" alt="Mona" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        L&amp;D Consultant
      </div>
    </MemberProfile>
  );
}
export function MemberNadiaAli({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Nadia Ali"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/ld-experts-ar/">
              <span>L&amp;D Experts</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/999.jpg" alt="Nadia Ali" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        L&amp;D Specialist{" "}
      </div>
    </MemberProfile>
  );
}
export function MemberNerminAbdelnaser({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Nermin Abdelnaser"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/operations/">
              <span>Operations</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/4366.jpg" alt="Nermin Abdelnaser" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        Project Manager
      </div>
    </MemberProfile>
  );
}
export function MemberNevineMohamed({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Nevine Mohamed"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/marcom/">
              <span>Marcom</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/898.jpg" alt="Nevine Mohamed" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        Graphic Designer{" "}
      </div>
    </MemberProfile>
  );
}
export function MemberRashaGhazi({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Rasha Ghazi"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/rd/">
              <span>R&amp;D</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/77.jpg" alt="Rasha Ghazi" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        L&amp;D Consultant
      </div>
    </MemberProfile>
  );
}
export function MemberSalmaAdel({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Salma Adel"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/e-learning/">
              <span>E-Learning</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/6666.jpg" alt="Salma Adel" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        E-Learning Consultant
      </div>
    </MemberProfile>
  );
}
export function MemberSaraSadat({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Sara Sadat"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/sales/">
              <span>sales</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/0090.jpg" alt="Sara Sadat" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        {" "}
        Senior Account Manager{" "}
      </div>
    </MemberProfile>
  );
}
export function MemberShahendaElghndokly({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Shahenda Elghndokly"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/ld-experts-ar/">
              <span>L&amp;D Experts</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/Untitled-12.jpg" alt="Shahenda Elghndokly" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        L&amp;D Consultant{" "}
      </div>
    </MemberProfile>
  );
}
export function MemberShathaAlhashmi({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Shatha Alhashmi"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/advisors/">
              <span>Advisors</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/8582.jpg" alt="" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        <h3 className="elementor-heading-title elementor-size-default">
          <span style={{ color: "#993366" }}>Board Advisor</span>
        </h3>{" "}
        Shatha Alhashmi has over 20 years of experience in strategy and policy development and implementation. An
        internationally renowned leader in innovation, Shatha is currently an Advisor and board member. Throughout her
        career, Shatha has successfully launched multiple country-wide initiatives and public-private partnerships. She
        is highly skilled at stakeholder management, often managing large, multifaceted projects. Shatha’s innovation
        journey began in 2014 when she returned from completing her Master’s degree at Harvard University and joined the
        public sector in the UAE. Upon her return, Shatha led the development of a government innovation center. In this
        role, she led the design, development, and implementation of innovation strategies, projects, and initiatives
        across all sectors, which were recognized locally, regionally, and globally. Shatha previously spent over 5
        years in Abu Dhabi, where she led Strategy and Performance at the Council for Economic Development, the economic
        policy advisory council of the Emirate. Shatha’s role in the public sector started in 2004 at the center of
        Dubai, where she held various roles in key projects. Shatha serves as a member of the Board and Academic
        Committee of Zayed University alongside ministers and other experts, as well as the Human Resources Development
        Council of the Dubai Government. The Council, which includes leaders from the public and private sectors,
        oversees the implementation of policies, plans, and initiatives aimed at enhancing the employment of Emiratis in
        the private sector. Shatha is a bilingual public speaker and is often invited to speak at local and
        international platforms. She is a contributor to many publications in both English and Arabic. Shatha is an
        active advocate of public sector transformation, human capital development, innovation, sustainability,
        entrepreneurship, and youth development. She is a Certified Coach from Henley Business School – University of
        Reading. Shatha earned her Bachelor’s degree from Zayed University and two Master’s degrees from Harvard
        University and Oklahoma State University. She was a member of the Business School Dean’s Advisory Council at
        Zayed University, and a recipient of the prestigious HH Sheikh Mohamed Bin Zayed Scholarship.
      </div>
    </MemberProfile>
  );
}
export function MemberTarinmAdel({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Tarinm Adel"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/sales/">
              <span>sales</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/4454.jpg" alt="Tarinm Adel" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        Senior Account Manager
      </div>
    </MemberProfile>
  );
}
export function MemberYoustenaYoussef({ arabic = false }: MemberProps) {
  return (
    <MemberProfile
      name="Youstena Youssef"
      arabic={arabic}
      breadcrumbs={
        <>
          <li>
            <Link href="/member_cat/e-learning/">
              <span>E-Learning</span>
            </Link>
            <i className="delimiter"></i>
          </li>
        </>
      }
      portrait={<Portrait width="2560" height="2361" src="/media/2025/07/323.jpg" alt="Youstena Youssef" />}
    >
      <div className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left text-uppercase type-d9ef9c9"></div>
      <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 design-43bb8bd align-left">
        Instructional Designer -Project Based
      </div>
    </MemberProfile>
  );
}

function MemberProfile({
  name,
  breadcrumbs,
  portrait,
  arabic,
  children,
}: {
  name: string;
  breadcrumbs: React.ReactNode;
  portrait: React.ReactNode;
  arabic: boolean;
  children: React.ReactNode;
}) {
  return (
    <>
      <section className="page-top page-header-2">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div>
                <h1 className="page-title">Member - {name}</h1>
              </div>
              <nav aria-label="breadcrumb" className="breadcrumbs-wrap">
                <ul className="breadcrumb">
                  <li className="home">
                    <Link href={arabic ? "/ar/" : "/"} title="Go to Home Page">
                      <span>Home</span>
                    </Link>
                    <i className="delimiter"></i>
                  </li>
                  <li>
                    <Link href={arabic ? "/ar/member/" : "/member/"}>
                      <span>Member</span>
                    </Link>
                    <i className="delimiter" />
                  </li>
                  {breadcrumbs}
                  <li aria-current="page">{name}</li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </section>
      <main id="main" className="column2 column2-right-sidebar wide clearfix">
        <div className="container-fluid">
          <div className="row main-content-wrap">
            <div className="main-content col-lg-9">
              <div className="site-block">
                <div className="section-row layout-row top-row design-865039e site-inner-container design-f46b441">
                  <ContainerRow>
                    {portrait}
                    <Column className="col-md-7">
                      <h2 className="ui-custom_heading ui-do_custom_heading mb-0 design-43bb8bd align-left type-2461ba8">
                        Member - {name}
                      </h2>
                      {children}
                      <div className="site-separator">
                        <hr
                          className="separator-line design-36d5bf1 block-content_element align_center"
                          style={{
                            backgroundImage: "linear-gradient(to right, transparent, rgba(0,0,0,0.02), transparent)",
                            height: "1px",
                            width: "100%",
                          }}
                        />
                      </div>
                      <div className="section-row layout-row inner-row row align-items-center">
                        <Column className="mb-4 col-md-6">
                          <div className="ui-btn3-container mb-0 ui-btn3-left ui-do_btn">
                            <Link
                              className="ui-btn3 ui-btn3-shape-default design-a896861 btn btn-md btn-dark"
                              style={{ fontSize: "12px", fontWeight: "600", padding: "12px 24px" }}
                              href="/contact/"
                              title="Contact"
                            >
                              GET IN TOUCH
                            </Link>
                          </div>
                        </Column>
                        <Column className="text-md-end text-start mb-4 col-md-6">
                          <h6 className="ui-custom_heading ui-do_custom_heading d-inline-block m-r-md mb-0 design-43bb8bd align-left type-c17e2a3">
                            FOLLOW ME
                          </h6>
                          <a href="#">
                            <div
                              className="site-just-icon-wrapper site-icon circle m-r-xs"
                              style={{ color: "#ffffff", background: "#3b5998", fontSize: "14px" }}
                            >
                              <i className="fab fa-facebook-f"></i>
                            </div>
                          </a>
                          <a href="#">
                            <div
                              className="site-just-icon-wrapper site-icon circle m-r-xs"
                              style={{ color: "#ffffff", background: "#1da1f2", fontSize: "14px" }}
                            >
                              <i className="fab fa-twitter"></i>
                            </div>
                          </a>
                          <a href="#">
                            <div
                              className="site-just-icon-wrapper site-icon circle"
                              style={{ color: "#ffffff", background: "#262626", fontSize: "14px" }}
                            >
                              <i className="fab fa-instagram"></i>
                            </div>
                          </a>
                        </Column>
                      </div>
                    </Column>
                  </ContainerRow>
                </div>
              </div>
            </div>
            <Sidebar section="category" />
          </div>
        </div>
      </main>
    </>
  );
}
function Portrait({ src, alt, width, height }: { src: string; alt: string; width: `${number}`; height: `${number}` }) {
  return (
    <Column className="order-md-last m-b-lg col-md-5">
      <div className="block-image design-f9cf86b">
        <div className="post-image single">
          <Carousel
            className="post-slideshow site-carousel owl-carousel has-ccols ccols-1 nav-inside nav-inside-center nav-style-2 show-nav-hover"
            options={{}}
          >
            <div>
              <div className="img-thumbnail">
                <Image width={width} height={height} src={src} className="img-responsive" alt={alt} unoptimized />
                <span className="zoom" data-src={src} data-title="">
                  <i className="fas fa-search"></i>
                </span>
              </div>
            </div>
          </Carousel>
        </div>
      </div>
    </Column>
  );
}
