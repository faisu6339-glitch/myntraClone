<%@ page import="java.sql.*" %>
<%
String email = request.getParameter("email");
String password = request.getParameter("password");

Connection con = null;
PreparedStatement pst = null;
ResultSet rs = null;

try {
    Class.forName("com.mysql.cj.jdbc.Driver");
    con = DriverManager.getConnection("jdbc:mysql://localhost:3306/yourdb", "root", "yourpassword");

    String query = "SELECT * FROM users WHERE email = ? AND password = ?";
    pst = con.prepareStatement(query);
    pst.setString(1, email);
    pst.setString(2, password);

    rs = pst.executeQuery();
    if (rs.next()) {
        out.println("<script>alert('Login Successful'); window.location='welcome.jsp';</script>");
    } else {
        out.println("<script>alert('Invalid Email or Password'); window.location='account.html';</script>");
    }
} catch (Exception e) {
    out.println("Error: " + e);
}
%>
